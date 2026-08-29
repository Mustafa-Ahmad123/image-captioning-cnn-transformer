import torch
import torch.nn as nn
from model.encoder import PositionalEncoding

class TransformerDecoder(nn.Module):
    def __init__(self, vocab_size, d_model=512, n_heads=8, n_layers=3, dropout=0.1, max_len=25, pad_idx=0):
        super().__init__()
        self.d_model = d_model
        self.embedding = nn.Embedding(vocab_size, d_model, padding_idx=pad_idx)
        self.pos_encoding = PositionalEncoding(d_model, max_len=max_len)
        decoder_layer = nn.TransformerDecoderLayer(
            d_model=d_model, nhead=n_heads, dim_feedforward=d_model * 4,
            dropout=dropout, batch_first=True
        )
        self.transformer_decoder = nn.TransformerDecoder(decoder_layer, num_layers=n_layers)
        self.fc_out = nn.Linear(d_model, vocab_size)

    def generate_causal_mask(self, size):
        return torch.triu(torch.ones(size, size), diagonal=1).bool()

    def forward(self, captions, encoder_output):
        seq_len = captions.size(1)
        tgt_mask = self.generate_causal_mask(seq_len).to(captions.device)
        x = self.embedding(captions) * (self.d_model ** 0.5)
        x = self.pos_encoding(x)
        out = self.transformer_decoder(tgt=x, memory=encoder_output, tgt_mask=tgt_mask)
        return self.fc_out(out)
    