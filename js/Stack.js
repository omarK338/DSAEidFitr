/* ============================================================
   Stack.js — Stack Data Structure (علبة الكحك)
   Author : Omar
   ============================================================ */

const StackController = (function ()
{
    /* ── Constants ── */
    const MaxSize    = 7;
    const EmojiPool  = ['🍪', '🍪', '🍪', '🍪', '🌙', '⭐', '🎁'];

    /* ── Private State ── */
    let StackData = [];

    /* ── Helpers ── */
    function SetLog(Message)
    {
        document.getElementById('Stack-Log').textContent = Message;
    }

    function GetRandomEmoji()
    {
        const RandomIndex = Math.floor(Math.random() * EmojiPool.length);
        return EmojiPool[RandomIndex];
    }

    function UpdateSizeLabel()
    {
        const Label = document.getElementById('Stack-SizeLabel');
        Label.textContent = `الحجم: ${StackData.length} / ${MaxSize}`;
    }

    /* ── Render ── */
    function Render(IsPeeked = false)
    {
        const Wrapper = document.getElementById('Stack-Wrapper');
        Wrapper.innerHTML = '<div class="StackBase"></div>';

        UpdateSizeLabel();

        for (let Index = 0; Index < StackData.length; Index++)
        {
            const ItemDiv = document.createElement('div');
            ItemDiv.className = 'StackItem';
            ItemDiv.textContent = StackData[Index];

            const IsTopItem = (Index === StackData.length - 1);

            if (IsTopItem)
            {
                ItemDiv.classList.add('IsTop');
            }

            if (IsTopItem && IsPeeked)
            {
                ItemDiv.classList.add('IsPeeked');
            }

            Wrapper.insertBefore(ItemDiv, Wrapper.firstChild);
        }
    }

    /* ── Operations ── */
    function Push()
    {
        if (StackData.length >= MaxSize)
        {
            SetLog(`❌ Stack ممتلئ! مش هينفع تحط أكتر من ${MaxSize} كحكات.`);
            return;
        }

        const NewEmoji = GetRandomEmoji();
        StackData.push(NewEmoji);

        SetLog(`✅ Push → حطينا "${NewEmoji}" فوق العلبة. الحجم: ${StackData.length}`);
        Render();

        const TopItem = document.querySelector('.StackItem');
        if (TopItem)
        {
            const Rect = TopItem.getBoundingClientRect();
            App.Burst(Rect.left + 40, Rect.top);
        }
    }

    function Pop()
    {
        if (StackData.length === 0)
        {
            SetLog('❌ Stack فاضي! مفيش كحكة تاكلها.');
            return;
        }

        const PoppedEmoji = StackData.pop();
        SetLog(`😋 Pop → أكلنا "${PoppedEmoji}". الحجم: ${StackData.length}`);
        Render();
    }

    function Peek()
    {
        if (StackData.length === 0)
        {
            SetLog('❌ Stack فاضي!');
            return;
        }

        const TopEmoji = StackData[StackData.length - 1];
        SetLog(`👀 Peek → الكحكة اللي فوق هي "${TopEmoji}" — بنبص مش بناكل!`);
        Render(true);

        setTimeout(function () { Render(false); }, 1500);
    }

    function Reset()
    {
        StackData = [];
        Render();
        SetLog('↩ اتعمل Reset — العلبة فاضية تاني.');
    }

    /* ── Init ── */
    function Init()
    {
        Render();
    }

    /* ── Public API ── */
    return { Push, Pop, Peek, Reset, Init };

})();
