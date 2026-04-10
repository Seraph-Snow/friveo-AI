# Design System Specification

## 1. Overview & Creative North Star: "The Serene Concierge"
This design system moves away from the cluttered, high-anxiety aesthetic of traditional messaging apps toward a "Serene Concierge" experience. The Creative North Star is **Architectural Calm**: a digital environment that feels like a quiet, high-end gallery rather than a chaotic chat room.

To move beyond the "template" look, we employ **Intentional Asymmetry**. Navigation elements are weighted to one side to create a clear visual path, while message bubbles use variable widths to mimic the rhythm of natural conversation. We reject the rigid, boxed-in grid in favor of **Organic Layering**—using depth and tonal shifts rather than lines to define boundaries.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a sophisticated interplay of `primary` teals and `surface` neutrals, designed to reduce cognitive load.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders for sectioning. Structural boundaries must be defined solely through background color shifts.
*   *Example:* A sidebar using `surface-container-low` should sit flush against a main chat area using `surface`. The "edge" is created by the color transition, not a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the `surface-container` tiers to create "nested" depth:
*   **Base Layer:** `surface` (The foundation).
*   **Secondary Layer:** `surface-container-low` (The sidebar background).
*   **Interactive Layer:** `surface-container-highest` (Hover states on list items).
*   **Elevated Layer:** `surface-container-lowest` (The actual chat bubbles, providing a "lifted" feel against a darker background).

### The "Glass & Gradient" Rule
To ensure a premium feel, use Glassmorphism for floating elements (like the top navigation bar). Apply `surface-container-lowest` at 80% opacity with a `20px` backdrop-blur. 

For CTAs and the Agent's message bubbles, use a subtle **Signature Texture**: a linear gradient transitioning from `primary` (#006b5f) to `primary_dim` (#005e53) at a 135-degree angle. This adds "visual soul" that flat colors lack.

---

## 3. Typography
We utilize **Inter** to create an editorial hierarchy. The goal is "Supportive Authority."

*   **Display & Headline (lg/md):** Used sparingly for onboarding or major section headers. High-contrast scaling ensures the brand feels intentional.
*   **Title (md/sm):** Used for contact names and active chat headers. These use `on_surface` to ensure prominence.
*   **Body (lg):** The default for message bubbles. This is the "voice" of the agent—clear, legible, and calm.
*   **Label (md/sm):** Used for timestamps and metadata. Use `on_surface_variant` at 70% opacity to ensure they stay in the background of the user’s subconscious.

**Editorial Rule:** Never center-align body text. All chat typography must be left-aligned (Agent) or right-aligned (User) to reinforce the conversational flow.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. 

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural "lift" mimicking fine paper.
*   **Ambient Shadows:** For floating elements (Modals/Popovers), use an extra-diffused shadow: `box-shadow: 0 12px 40px rgba(0, 107, 95, 0.06);`. Note the tint—we use a fraction of the `primary` color for the shadow to maintain a "teal-infused" atmosphere.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline_variant` token at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Navigation & Sidebar
*   **Fixed Top Nav:** Use `surface_bright` with a glassmorphism blur. Icons should be Lucide, 20px, using the `outline` color.
*   **Collapsible Sidebar:** Background is `surface_container_low`. Use `spacing-4` for padding. No dividers; separate chat history items using `spacing-2` vertical margins.

### Polished Message Bubbles
*   **Agent Bubble:** Background uses the `primary` gradient. Text is `on_primary`. Corner radius: `top-left: none`, others: `xl`.
*   **User Bubble:** Background is `secondary_container`. Text is `on_secondary_container`. Corner radius: `top-right: none`, others: `xl`.
*   **Logic:** The "sharp" corner indicates the speaker, while the `xl` (0.75rem) rounded corners maintain the "soft/supportive" vibe.

### Inputs & Actions
*   **The Message Input:** A `surface_container_highest` pill shape. Avoid a boxy look. Use `spacing-24` (horizontal) for generous internal padding.
*   **Buttons:**
    *   *Primary:* `primary` background, `on_primary` text. No shadow, but a slight scale-up (1.02x) on hover.
    *   *Ghost:* `surface_variant` with `on_surface_variant` text for secondary actions like "Attach File."

### Lists (Chat History)
*   **Forbid Dividers:** Use `surface_container_high` as a background hover state to indicate selection. Separate the "Last Message" preview from the "Contact Name" using `body-sm` and `on_surface_variant`.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use whitespace (`spacing-8` and `spacing-10`) to separate groups of messages.
*   **Do** use Lucide icons with a `stroke-width` of 1.5px to maintain a delicate, high-end feel.
*   **Do** use `surface_tint` for very subtle active-state highlights.

### Don't:
*   **Don't** use pure black (#000000). Use `on_surface` (#2d3433) for all "black" text to keep the palette soft.
*   **Don't** use traditional "WhatsApp Green." Our `primary` teal is deeper and more professional.
*   **Don't** use standard "drop shadows" on message bubbles; let the background color shifts handle the hierarchy.
*   **Don't** use "playful" animations. Transitions should be slow (300ms+) and use a `cubic-bezier(0.4, 0, 0.2, 1)` for a weighted, premium movement.