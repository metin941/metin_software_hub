const CORRECT_PASSWORD = "mercedes190"; // Change to your desired password
let isAuthenticated = false;

// Toggle modal visibility
function toggleAuthModal() {
    const modal = document.getElementById('authModal');
    const isVisible = modal.style.display === 'flex';
    
    // If authenticated, clicking the button shouldn't open the modal again
    if (isVisible) {
        modal.style.display = 'none';
    } else {
        if (isAuthenticated) return; // Keep modal closed if already logged in
        modal.style.display = 'flex';
        document.getElementById('passInput').value = '';
        document.getElementById('modalError').textContent = '';
        document.getElementById('passInput').focus();
    }
}

// Verify password and inject secured apps once
function verifyPassword() {
    const input = document.getElementById('passInput').value;
    const errorEl = document.getElementById('modalError');

    if (input === CORRECT_PASSWORD) {
        isAuthenticated = true;
        
        // Update auth button state
        const authBtn = document.getElementById('authBtn');
        authBtn.textContent = "🔓 CLEARANCE_GRANTED";
        authBtn.style.color = "var(--neon-green)";
        authBtn.style.borderColor = "var(--neon-green)";

        // Inject secured apps only if not already injected
        if (!document.querySelector('.secured-card')) {
            injectSecuredApps();
        }

        // Close modal properly
        document.getElementById('authModal').style.display = 'none';
    } else {
        errorEl.textContent = "ACCESS_DENIED: Invalid security clearance key.";
    }
}

// Function to render protected apps when logged in
function injectSecuredApps() {
    const grid = document.getElementById('appGrid');

    const securedAppHTML = `
        <div class="card secured-card" data-name="Siemens Multi output signal generator">
            <div class="card-inner">
                <div class="card-top">
                    <h4>MULTI_OUTPUT_SIGNAL_GENERATOR.EXE</h4>
                    <span class="badge secured">RESTRICTED_ACCESS</span>
                </div>
                <div class="meta">
                    <span>SYS: WINDOWS_X64</span>
                    <span>ENC: AES-256-GCM</span>
                </div>
                <p>Multi output signal generator for Siemens industrial applications. For simulating various signal outputs. Such as analog, digital, and PWM signals. This software must be used with additional signal box based on arduino.</p>
            </div>
            <div class="card-footer">
                <a href="https://drive.google.com/uc?export=download&id=1P_cIKirpk3g89iu0h-JBQVC4cISwUgnj" class="btn-download secured-btn">DECRYPT_DOWNLOAD</a>
            </div>
        </div>

        <div class="card secured-card" data-name="Siemens PXC discovery tool (internal)">
            <div class="card-inner">
                <div class="card-top">
                    <h4>PXC_DISCOVERY_TOOL.EXE</h4>
                    <span class="badge secured">RESTRICTED_ACCESS</span>
                </div>
                <div class="meta">
                    <span>SYS: WINDOWS_X64</span>
                    <span>ENC: AES-256-GCM</span>
                </div>
                <p>Internal PXC discovery tool for Siemens device diagnostics. Requires nmap and solid network knowledge.</p>
            </div>
            <div class="card-footer">
                <a href="https://drive.google.com/uc?export=download&id=1ojEFid-NdkGrVqnkRyY4deMqcX-YyJjI" class="btn-download secured-btn">DECRYPT_DOWNLOAD</a>
            </div>
        </div>
    `;

    grid.insertAdjacentHTML('beforeend', securedAppHTML);
}

// Allow Enter key to submit modal
document.getElementById('passInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') verifyPassword();
});

// Search filter
document.getElementById('searchInput').addEventListener('input', function (e) {
    const term = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const keywords = card.getAttribute('data-name');
        if (keywords.includes(term)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});