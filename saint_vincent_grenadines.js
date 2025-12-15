const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Get canvas dimensions
const w = canvas.width;
const h = canvas.height;

// Define Colors
const BLUE = "#00247C";   // Dark Blue
const YELLOW = "#FCD116"; // Bright Yellow
const GREEN = "#009A44";  // Green (Stripes and Diamonds)

// --- 1. Define Stripe Widths (Ratio 1:2:1) ---
const blueWidth = w * 0.25;
const yellowWidth = w * 0.50;
const greenWidth = w * 0.25;

const center_x = w / 2;
const center_y = h / 2;

// --- 2. Draw the Three Vertical Stripes ---

// Blue Stripe (Left)
ctx.fillStyle = BLUE;
ctx.fillRect(0, 0, blueWidth, h);

// Yellow Stripe (Center)
ctx.fillStyle = YELLOW;
ctx.fillRect(blueWidth, 0, yellowWidth, h);

// Green Stripe (Right)
ctx.fillStyle = GREEN;
ctx.fillRect(blueWidth + yellowWidth, 0, greenWidth, h);


// --- 3. Draw the Three Central Diamonds (The Gems) ---

// Dimensions and positioning for the V-shape
const diamond_h = h / 10; // Height of one diamond
const diamond_w = w / 18; // Width of one diamond
const vertical_spacing = diamond_h * 1.5; // Vertical distance between centers

// The coordinates for the three diamond centers (x, y)
const center1_y = center_y - vertical_spacing / 3; // Top two diamonds are centered slightly above the flag's vertical center
const center2_y = center1_y;
const center3_y = center_y + vertical_spacing / 2; // Bottom diamond is centered slightly below

// Diamond 1 (Top Left)
// Moves horizontally to the left from the center line
const center1_x = center_x - diamond_w-13; 
drawDiamond(center1_x, center1_y, diamond_w, diamond_h);

// Diamond 2 (Top Right)
// Moves horizontally to the right from the center line
const center2_x = center_x + diamond_w +13; 
drawDiamond(center2_x, center2_y, diamond_w, diamond_h);

// Diamond 3 (Bottom Center)
// Stays vertically centered, forming the point of the 'V'
const center3_x = center_x; 
drawDiamond(center3_x, center3_y, diamond_w, diamond_h);


// --- Helper Function to Draw a Filled Diamond ---
function drawDiamond(x_center, y_center, width, height) {
    ctx.fillStyle = GREEN;
    ctx.beginPath();
    
    // Top point
    ctx.moveTo(x_center, y_center - height);
    
    // Right point
    ctx.lineTo(x_center + width, y_center);
    
    // Bottom point
    ctx.lineTo(x_center, y_center + height);
    
    // Left point
    ctx.lineTo(x_center - width, y_center);
    
    ctx.closePath();
    ctx.fill();
}