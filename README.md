# Image Captioning with CNN and Transformer Encoder-Decoder

An end-to-end image captioning system that combines a convolutional neural network for visual feature extraction with a Transformer encoder-decoder architecture for natural language generation. Given an input image, the model generates a descriptive caption in plain English.

## Overview

This project was built as a practical exploration of Transformer architectures applied to a multimodal task, serving as preparation for further work in vision-language modeling and self-supervised representation learning.

The pipeline is structured as follows:

1. A pretrained ResNet50 backbone extracts a 7x7x2048 spatial feature map from the input image, which is reshaped into a sequence of 49 patch-level feature vectors.
2. A Transformer encoder refines these visual features using multi-head self-attention, allowing each region of the image to incorporate context from every other region.
3. A Transformer decoder generates the caption token by token, using masked self-attention over previously generated words and cross-attention over the encoded image features to determine which regions of the image are relevant at each step.

## Architecture

- **CNN Backbone:** ResNet50 (ImageNet pretrained, classification head removed)
- **Encoder:** Multi-layer Transformer encoder with sinusoidal positional encoding
- **Decoder:** Multi-layer Transformer decoder with causal masking and cross-attention
- **Embedding Dimension:** 512
- **Attention Heads:** 8
- **Encoder/Decoder Layers:** 3 each

## Dataset

The model was trained on the Flickr8k dataset, consisting of approximately 8,000 images with five human-annotated captions each. Captions were lowercased, stripped of punctuation, and tokenized at the word level, with a vocabulary built from tokens appearing at least twice in the training set.

## Training Details

- Optimizer: Adam, learning rate 3e-4
- Loss: Cross-entropy with padding tokens excluded
- Training strategy: Teacher forcing
- CNN backbone frozen during training; only the Transformer encoder and decoder were updated
- Gradient clipping applied to stabilize training

## Project Structure
