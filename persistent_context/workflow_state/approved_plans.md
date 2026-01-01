# Landing Page & Winnowing Architecture Plan

## 1. Core Philosophy: "The Traction Signal"
The platform serves as a proof-of-execution artifact for investors, demonstrating active supply acquisition, operational scaling, and pent-up demand.

## 2. Component Architecture

### **A. The Landing Page (The Gateway)**
*   **Path**: `/`
*   **Layout**: `LandingPageLayout` (Handles i18n direction).
*   **Hero**: `TrifectaHero`
    *   **Desktop**: 3-Column Split (`SplitCol`). Hover expansion interaction.
    *   **Mobile**: Vertical Stack (`StackCard`). "Power Stack" layout.
*   **Content**: "The Three Doors"
    1.  **Landlord**: "The Eligibility Check" (Asset Intelligence).
    2.  **Realtor**: "The Professional Assessment" (Career Stability).
    3.  **Renter**: "The Launchpad" (Waitlist).

### **B. The Winnowing Flows (Mini-Landers)**
Dedicated routes for each persona. Landlords and Realtors go through a "Wizard" to prove intent/quality (Winnowing). Renters go through a low-friction "Short Waitlist" to prove demand volume.

*   **Landlord Track** (`/join/landlord`) - *The Asset Optimizer*
    *   **Step 1**: Location Check (Mock).
    *   **Step 2**: Asset Details (Bed/Bath).
    *   **Step 3**: Condition/Status.
    *   **Step 4**: "Qualification Success".
    *   **Step 5**: Email Capture.

*   **Realtor Track** (`/join/realtor`) - *The Career Upgrade*
    *   **Step 1**: Experience (Years).
    *   **Step 2**: Service Mindset (Selection).
    *   **Step 3**: "Profile Match".
    *   **Step 4**: CV/Contact Capture.

*   **Renter Track** (`/join/renter`) - *The Launchpad*
    *   **Strategy**: Low friction, high volume.
    *   **Step 1**: "Join the Queue" (Email Input).
    *   **Step 2**: Success Message ("You are #142 in line").

## 3. Data Strategy (Mocked)
*   **Store**: `WinnowingStore` (Zustand).
    *   Actions: `submitLandlord`, `submitRealtor`, `submitRenter`.
    *   State: Transient wizard data.
*   **Schema**:
    *   `LandlordSubmission`: `{ location, beds, status, email }`
    *   `RealtorSubmission`: `{ years, mindset, email }`
    *   `RenterSubmission`: `{ email }`

## 4. Visual Design System
*   **Typography**: Inter (EN) / Heebo (HE).
*   **Palette**:
    *   Landlord: Deep Blue/Gold (Trust).
    *   Realtor: Navy/Slate (Professional).
    *   Renter: Coral/Teal (Vibrant).
*   **Motion**: Framer Motion for wizard transitions (Slide/Fade).

## 5. Implementation Sequence
1.  **Foundation**: Setup `LandingPageLayout` and `LanguageStore`.
2.  **Hero**: Implement `TrifectaHero` (Desktop/Mobile split).
3.  **Winnowing Components**: Create `WizardLayout` and step components for Landlords/Realtors.
4.  **Renter Component**: Create simple `WaitlistForm`.
5.  **Integration**: Connect routes and `WinnowingStore`.
