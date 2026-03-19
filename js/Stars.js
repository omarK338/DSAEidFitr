/* ============================================================
   Stars.js — Animated Night Sky Background
   Author : Omar
   ============================================================ */

const Stars = (function ()
{
    /* ── Private State ── */
    const StarCount  = 120;
    let   StarList   = [];
    let   CanvasRef  = null;
    let   CtxRef     = null;

    /* ── Star Object Factory ── */
    function CreateStar()
    {
        return {
            X     : Math.random() * CanvasRef.width,
            Y     : Math.random() * CanvasRef.height,
            Radius: Math.random() * 1.5 + 0.3,
            Speed : Math.random() * 0.008 + 0.002,
            Phase : Math.random() * Math.PI * 2,
        };
    }

    /* ── Resize Handler ── */
    function ResizeCanvas()
    {
        CanvasRef.width  = window.innerWidth;
        CanvasRef.height = window.innerHeight;
    }

    /* ── Initialize Stars Array ── */
    function InitStars()
    {
        ResizeCanvas();
        StarList = [];

        for (let Index = 0; Index < StarCount; Index++)
        {
            StarList.push(CreateStar());
        }
    }

    /* ── Draw One Frame ── */
    function DrawFrame()
    {
        CtxRef.clearRect(0, 0, CanvasRef.width, CanvasRef.height);

        const Now = Date.now() / 1000;

        for (const Star of StarList)
        {
            const AlphaValue = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(Now * Star.Speed * 10 + Star.Phase));

            CtxRef.beginPath();
            CtxRef.arc(Star.X, Star.Y, Star.Radius, 0, Math.PI * 2);
            CtxRef.fillStyle = `rgba(245, 220, 150, ${AlphaValue})`;
            CtxRef.fill();
        }

        requestAnimationFrame(DrawFrame);
    }

    /* ── Public Init ── */
    function Init()
    {
        CanvasRef = document.getElementById('StarsCanvas');
        CtxRef    = CanvasRef.getContext('2d');

        window.addEventListener('resize', InitStars);

        InitStars();
        DrawFrame();
    }

    /* ── Public API ── */
    return { Init };

})();
