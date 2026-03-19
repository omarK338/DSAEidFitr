/* ============================================================
   Sort.js — Sorting Algorithms Visualizer (ترتيب الكحك)
   Author : Omar
   ============================================================ */

const SortController = (function ()
{
    /* ── Constants ── */
    const BarCount      = 8;
    const StepDelay     = 420;  /* ms between each comparison step */
    const KahkEmoji     = '🍪';

    /* ── Private State ── */
    let BarList    = [];
    let IsSorting  = false;

    /* ── Helpers ── */
    function SetLog(Message)
    {
        document.getElementById('Sort-Log').textContent = Message;
    }

    function SetButtonsDisabled(IsDisabled)
    {
        document.getElementById('Sort-Btn').disabled    = IsDisabled;
        document.getElementById('Shuffle-Btn').disabled = IsDisabled;
    }

    function Sleep(Milliseconds)
    {
        return new Promise(function (Resolve) { setTimeout(Resolve, Milliseconds); });
    }

    function GetSelectedAlgo()
    {
        return document.getElementById('Algo-Select').value;
    }

    /* ── Bar Object Factory ── */
    function CreateBar(Value)
    {
        return {
            Value : Value,
            Emoji : KahkEmoji,
        };
    }

    /* ── Initialize Bars (ordered 1..N) ── */
    function InitBars()
    {
        BarList = [];

        for (let Index = 1; Index <= BarCount; Index++)
        {
            BarList.push(CreateBar(Index));
        }
    }

    /* ── Fisher-Yates Shuffle ── */
    function ShuffleArray()
    {
        for (let Index = BarList.length - 1; Index > 0; Index--)
        {
            const RandomIndex = Math.floor(Math.random() * (Index + 1));
            const Temp        = BarList[Index];
            BarList[Index]    = BarList[RandomIndex];
            BarList[RandomIndex] = Temp;
        }
    }

    /* ── Render Bars ── */
    function Render(HighlightA = -1, HighlightB = -1, SortedIndices = [])
    {
        const Container = document.getElementById('Bars-Container');
        Container.innerHTML = '';

        for (let Index = 0; Index < BarList.length; Index++)
        {
            const BarData = BarList[Index];
            const Wrap    = document.createElement('div');
            Wrap.className = 'BarWrap';

            const BarDiv = document.createElement('div');
            BarDiv.className = 'Bar';

            /* -- Assign state class -- */
            const IsSortedBar   = SortedIndices.includes(Index);
            const IsComparingBar = (Index === HighlightA || Index === HighlightB);

            if (IsSortedBar)
            {
                BarDiv.classList.add('IsSorted');
            }
            else if (IsComparingBar)
            {
                BarDiv.classList.add('IsComparing');
            }

            /* -- Height based on value percentage -- */
            const HeightPercent = (BarData.Value / BarCount) * 100;
            BarDiv.style.height = Math.max(HeightPercent * 1.9, 28) + 'px';
            BarDiv.textContent  = BarData.Emoji;

            /* -- Value label below bar -- */
            const ValLabel = document.createElement('div');
            ValLabel.className   = 'BarValue';
            ValLabel.textContent = BarData.Value;

            Wrap.appendChild(BarDiv);
            Wrap.appendChild(ValLabel);
            Container.appendChild(Wrap);
        }
    }

    /* ── Swap Two Bars ── */
    function SwapBars(IndexA, IndexB)
    {
        const Temp     = BarList[IndexA];
        BarList[IndexA] = BarList[IndexB];
        BarList[IndexB] = Temp;
    }

    /* ────────────────────────────────────────
       BUBBLE SORT
    ──────────────────────────────────────── */
    async function RunBubbleSort()
    {
        SetLog('Bubble Sort — بنقارن كل كحكتين جنب بعض 🫧');

        const Length    = BarList.length;
        const SortedSet = [];

        for (let Pass = 0; Pass < Length - 1; Pass++)
        {
            for (let Index = 0; Index < Length - Pass - 1; Index++)
            {
                Render(Index, Index + 1, SortedSet);
                await Sleep(StepDelay);

                const LeftIsLarger = (BarList[Index].Value > BarList[Index + 1].Value);

                if (LeftIsLarger)
                {
                    SwapBars(Index, Index + 1);
                    SetLog(`Swap! ${BarList[Index + 1].Value} ↔ ${BarList[Index].Value}`);
                    Render(Index, Index + 1, SortedSet);
                    await Sleep(StepDelay);
                }
            }

            SortedSet.push(Length - 1 - Pass);
        }

        SortedSet.push(0);
        return SortedSet;
    }

    /* ────────────────────────────────────────
       SELECTION SORT
    ──────────────────────────────────────── */
    async function RunSelectionSort()
    {
        SetLog('Selection Sort — بندور على أصغر كحكة في كل مرة 🎯');

        const Length    = BarList.length;
        const SortedSet = [];

        for (let Start = 0; Start < Length - 1; Start++)
        {
            let MinIndex = Start;

            for (let Search = Start + 1; Search < Length; Search++)
            {
                Render(MinIndex, Search, SortedSet);
                SetLog(`بندور على الأصغر... حاليًا: ${BarList[MinIndex].Value}`);
                await Sleep(StepDelay);

                const FoundSmaller = (BarList[Search].Value < BarList[MinIndex].Value);

                if (FoundSmaller)
                {
                    MinIndex = Search;
                }
            }

            const NeedSwap = (MinIndex !== Start);

            if (NeedSwap)
            {
                SwapBars(Start, MinIndex);
                SetLog(`وضعنا ${BarList[Start].Value} في مكانه ✅`);
            }

            SortedSet.push(Start);
            Render(-1, -1, SortedSet);
            await Sleep(StepDelay);
        }

        SortedSet.push(Length - 1);
        return SortedSet;
    }

    /* ────────────────────────────────────────
       INSERTION SORT
    ──────────────────────────────────────── */
    async function RunInsertionSort()
    {
        SetLog('Insertion Sort — بنحشر كل كحكة في مكانها الصح 🃏');

        const Length    = BarList.length;
        const SortedSet = [0];

        for (let Current = 1; Current < Length; Current++)
        {
            const KeyBar = { ...BarList[Current] };
            let   Shift  = Current - 1;

            SetLog(`بنحشر الكحكة رقم ${KeyBar.Value}`);

            while (Shift >= 0 && BarList[Shift].Value > KeyBar.Value)
            {
                const SortedSoFar = SortedSet.filter(function (I) { return I < Current; });

                Render(Shift, Shift + 1, SortedSoFar);
                await Sleep(StepDelay);

                BarList[Shift + 1] = BarList[Shift];
                Shift--;

                Render(Shift + 1, Shift + 2, SortedSoFar);
                await Sleep(StepDelay);
            }

            BarList[Shift + 1] = KeyBar;
            SortedSet.push(Current);

            Render(-1, -1, SortedSet);
            await Sleep(StepDelay);
        }

        return SortedSet;
    }

    /* ── Public: Start Sort ── */
    async function Start()
    {
        if (IsSorting) { return; }

        IsSorting = true;
        SetButtonsDisabled(true);

        const SelectedAlgo = GetSelectedAlgo();
        let   FinalSorted  = [];

        if (SelectedAlgo === 'bubble')
        {
            FinalSorted = await RunBubbleSort();
        }
        else if (SelectedAlgo === 'selection')
        {
            FinalSorted = await RunSelectionSort();
        }
        else if (SelectedAlgo === 'insertion')
        {
            FinalSorted = await RunInsertionSort();
        }

        /* Mark all as sorted */
        const AllIndices = BarList.map(function (_, I) { return I; });
        Render(-1, -1, AllIndices);

        SetLog('✅ تم الترتيب! كل الكحكات في مكانها الصح 🎉');
        App.Burst(window.innerWidth / 2, window.innerHeight / 3);

        IsSorting = false;
        SetButtonsDisabled(false);
    }

    /* ── Public: Shuffle ── */
    function Shuffle()
    {
        if (IsSorting) { return; }

        InitBars();
        ShuffleArray();
        Render();
        SetLog('تم الخلط! جاهز للترتيب 🔀');
    }

    /* ── Init ── */
    function Init()
    {
        InitBars();
        Shuffle();
    }

    /* ── Public API ── */
    return { Start, Shuffle, Init };

})();
