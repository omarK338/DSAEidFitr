/* ============================================================
   Queue.js — Queue Data Structure (طابور العيد)
   Author : Omar
   ============================================================ */

const QueueController = (function ()
{
    /* ── Constants ── */
    const MaxSize   = 8;
    const EmojiPool = ['🍪', '🍪', '🍪', '🍪', '🌙', '⭐', '🎁', '🕌'];

    /* ── Private State ── */
    let QueueData = [];

    /* ── Helpers ── */
    function SetLog(Message)
    {
        document.getElementById('Queue-Log').textContent = Message;
    }

    function GetRandomEmoji()
    {
        const RandomIndex = Math.floor(Math.random() * EmojiPool.length);
        return EmojiPool[RandomIndex];
    }

    /* ── Build Item Element ── */
    function BuildItemElement(Emoji, Index)
    {
        const ItemDiv = document.createElement('div');
        ItemDiv.className = 'QueueItem';

        ItemDiv.textContent = Emoji;

        const IsFrontItem = (Index === 0);
        const IsRearItem  = (Index === QueueData.length - 1) && (QueueData.length > 1);

        if (IsFrontItem)
        {
            ItemDiv.classList.add('IsFront');

            const FrontTag = document.createElement('span');
            FrontTag.className   = 'ItemTag';
            FrontTag.textContent = 'Front';
            ItemDiv.appendChild(FrontTag);
        }

        if (IsRearItem)
        {
            const RearTag = document.createElement('span');
            RearTag.className   = 'ItemTag';
            RearTag.textContent = 'Rear';
            ItemDiv.appendChild(RearTag);
        }

        return ItemDiv;
    }

    /* ── Render ── */
    function Render()
    {
        const Track = document.getElementById('Queue-Track');
        Track.innerHTML = '';

        if (QueueData.length === 0)
        {
            Track.innerHTML = '<span class="QueueEmpty">الطابور فاضي 🕌</span>';
            return;
        }

        for (let Index = 0; Index < QueueData.length; Index++)
        {
            const ItemElement = BuildItemElement(QueueData[Index], Index);
            Track.appendChild(ItemElement);

            const IsNotLast = (Index < QueueData.length - 1);

            if (IsNotLast)
            {
                const ArrowSpan = document.createElement('span');
                ArrowSpan.className   = 'QueueArrow';
                ArrowSpan.textContent = '→';
                Track.appendChild(ArrowSpan);
            }
        }
    }

    /* ── Operations ── */
    function Enqueue()
    {
        if (QueueData.length >= MaxSize)
        {
            SetLog('❌ الطابور ممتلئ! مفيش مكان.');
            return;
        }

        const NewEmoji = GetRandomEmoji();
        QueueData.push(NewEmoji);

        SetLog(`✅ Enqueue → "${NewEmoji}" انضم للطابور من الآخر. الطول: ${QueueData.length}`);
        Render();
    }

    function Dequeue()
    {
        if (QueueData.length === 0)
        {
            SetLog('❌ الطابور فاضي!');
            return;
        }

        const FrontEmoji = QueueData.shift();
        SetLog(`✋ Dequeue → "${FrontEmoji}" اتوزعت من الأول. الطول: ${QueueData.length}`);
        Render();
    }

    function Reset()
    {
        QueueData = [];
        Render();
        SetLog('↩ الطابور اتمسح.');
    }

    /* ── Init ── */
    function Init()
    {
        Render();
    }

    /* ── Public API ── */
    return { Enqueue, Dequeue, Reset, Init };

})();
