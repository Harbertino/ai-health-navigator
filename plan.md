# MediGuide AI Implementation Plan

## Overview
MediGuide AI is a mobile-friendly health guidance assistant. It provides symptom guidance and document summarization while strictly adhering to medical safety protocols.

## Features
1. **Landing Page**: Modern hero section with a clear medical disclaimer.
2. **Symptom Checker (Chat)**:
   - Interactive chat interface.
   - Emergency keyword detection (chest pain, breathing issues, etc.).
   - Multi-turn conversation mock logic.
3. **Document Upload**:
   - File drop zone for prescriptions/test results.
   - Simulated AI summarization.
4. **User Profile**: Personal info storage (age, gender, language).
5. **Privacy & Consent**: Transparent data usage policy.
6. **Persistent Disclaimer**: Visible across all pages.

## Technical Details
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (Healthcare theme: Blue/Green/White)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Components**: shadcn/ui (Button, Input, Card, etc.)

## Safety Logic
- Emergency triggers: "chest pain", "breathing", "bleeding", "unconscious", "seizure".
- Disclaimer required on every response.
- No drug names recommended, only "consult a pharmacist".

## File Structure
- `src/App.tsx`: Main router and layout.
- `src/components/Navigation.tsx`: Responsive navigation.
- `src/components/Disclaimer.tsx`: Persistent safety banner.
- `src/pages/Home.tsx`: Hero & CTA.
- `src/pages/Chat.tsx`: Symptom checker logic.
- `src/pages/Upload.tsx`: Document processing.
- `src/pages/Profile.tsx`: User preferences.
- `src/pages/Privacy.tsx`: Legal content.
