from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import torch
from PIL import Image
import torchvision.transforms as transforms
import io

from model.encoder import CNNEncoder, TransformerEncoder
from model.decoder import TransformerDecoder

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

checkpoint = torch.load("model/image_captioning_model.pth", map_location=device)
word2idx = checkpoint['word2idx']
idx2word = checkpoint['idx2word']
vocab_size = checkpoint['vocab_size']

encoder_cnn = CNNEncoder().to(device)
encoder_transformer = TransformerEncoder(
    d_model=checkpoint['d_model'],
    n_heads=checkpoint['n_heads'],
    n_layers=checkpoint['n_layers']
).to(device)
decoder = TransformerDecoder(
    vocab_size=vocab_size,
    d_model=checkpoint['d_model'],
    n_heads=checkpoint['n_heads'],
    n_layers=checkpoint['n_layers'],
    pad_idx=word2idx['<pad>']
).to(device)

encoder_cnn.load_state_dict(checkpoint['encoder_cnn_state_dict'])
encoder_transformer.load_state_dict(checkpoint['encoder_transformer_state_dict'])
decoder.load_state_dict(checkpoint['decoder_state_dict'])

encoder_cnn.eval()
encoder_transformer.eval()
decoder.eval()

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

def generate_caption(image: Image.Image, max_len=25):
    image_tensor = transform(image).unsqueeze(0).to(device)
    with torch.no_grad():
        cnn_features = encoder_cnn(image_tensor)
        encoded = encoder_transformer(cnn_features)
        generated = [word2idx['<start>']]
        for _ in range(max_len):
            cap_input = torch.tensor(generated).unsqueeze(0).to(device)
            logits = decoder(cap_input, encoded)
            next_token = logits[0, -1, :].argmax().item()
            generated.append(next_token)
            if next_token == word2idx['<end>']:
                break
        words = [idx2word[idx] for idx in generated if idx not in
                 [word2idx['<start>'], word2idx['<end>'], word2idx['<pad>']]]
    return ' '.join(words)

@app.get("/")
def health_check():
    return {"status": "running", "vocab_size": vocab_size}

@app.post("/caption")
async def caption_image(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert('RGB')
    caption = generate_caption(image)
    return JSONResponse({"caption": caption})