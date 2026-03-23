import { keyframes } from '@emotion/react';

export const borderGlow = keyframes`
  0% { opacity: 0.5; box-shadow: 0 0 4px #4096ff; }
  100% { opacity: 0.8; box-shadow: 0 0 8px #4096ff; }
`;

export const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
`;

export const insertPulse = keyframes`
  0% {
    background: linear-gradient(90deg, #4096ff 0%, #69b1ff 100%);
    box-shadow: 0 0 8px rgba(64, 128, 255, 0.4);
  }
  100% {
    background: linear-gradient(90deg, #69b1ff 0%, #4096ff 100%);
    box-shadow: 0 0 12px rgba(64, 128, 255, 0.6);
  }
`;

export const dotPulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 4px rgba(64, 128, 255, 0.5); }
  100% { transform: scale(1.1); box-shadow: 0 0 8px rgba(64, 128, 255, 0.8); }
`;
