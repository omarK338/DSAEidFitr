/* ============================================================
   App.js — Main Application Controller
   Author : Omar
   ============================================================ */

const App = (function ()
{
    /* ── Confetti Colors ── */
    const ConfettiColors = ['#f5c842', '#e8a020', '#4caf78', '#e05a4e', '#5ab4e0', '#f5e6c8'];

    /* ── Tab Switching ── */
    function SwitchTab(TabName, ClickedButton)
    {
        /* Hide all panels */
        const AllPanels = document.querySelectorAll('.Panel');
        for (const Panel of AllPanels)
        {
            Panel.classList.remove('Active');
        }

        /* Deactivate all tab buttons */
        const AllButtons = document.querySelectorAll('.TabBtn');
        for (const Button of AllButtons)
        {
            Button.classList.remove('Active');
        }

        /* Show target panel */
        const TargetPanel = document.getElementById('Panel-' + TabName);
        if (TargetPanel)
        {
            TargetPanel.classList.add('Active');
        }

        /* Activate clicked button */
        if (ClickedButton)
        {
            ClickedButton.classList.add('Active');
        }
    }

    /* ── Confetti Burst Effect ── */
    function Burst(OriginX, OriginY)
    {
        const PieceCount = 18;

        for (let Index = 0; Index < PieceCount; Index++)
        {
            const Piece = document.createElement('div');
            Piece.className = 'ConfettiPiece';

            const RandomColor  = ConfettiColors[Math.floor(Math.random() * ConfettiColors.length)];
            const RandomOffset = (Math.random() - 0.5) * 80;

            Piece.style.left       = OriginX + 'px';
            Piece.style.top        = OriginY + 'px';
            Piece.style.background = RandomColor;
            Piece.style.transform  = `rotate(${Math.random() * 360}deg)`;
            Piece.style.marginLeft = RandomOffset + 'px';

            document.body.appendChild(Piece);

            setTimeout(function () { Piece.remove(); }, 1300);
        }
    }

    /* ── App Startup ── */
    function Init()
    {
        Stars.Init();
        StackController.Init();
        QueueController.Init();
        SortController.Init();
    }

    /* ── Public API ── */
    return { SwitchTab, Burst, Init };

})();

/* ── Run on DOM Ready ── */
document.addEventListener('DOMContentLoaded', function ()
{
    App.Init();
});
