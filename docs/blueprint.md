# **App Name**: VoteRight

## Core Features:

- Poll Creation: Admin panel feature to create new polls with multiple choices and photo uploads.
- Poll Deletion: Admin panel feature to delete existing polls.
- Anonymous Voting: Users can vote on polls via a shared link without needing to log in.
- IP Address Validation: Ensure each unique IP address can only cast one vote per poll. Validation of client IP occurs in a NextJS API route before saving votes to Firestore.
- Real-time Result Display: Display poll results immediately after a user votes.
- Results Chart: Admin panel feature to visualize vote counts with charts.
- Poll Recommendation: Generative AI tool to recommend related polls based on current trends, improving user engagement. LLM will consider factors such as poll topics, user's voting history (if available), and current event data, from a data source to curate the recommendations.

## Style Guidelines:

- Primary color: Saturated blue (#4285F4) for trust and reliability.
- Background color: Light gray (#F5F5F5), a desaturated version of the primary.
- Accent color: A vibrant shade of purple (#9C27B0) for CTAs and important interactive elements.
- Body and headline font: 'Inter', a sans-serif with a clean, modern feel that maintains neutrality.
- Use simple, intuitive icons for poll options and admin actions.
- Clear, responsive layout with easily accessible voting buttons.
- Subtle animations to highlight voting actions and result updates.