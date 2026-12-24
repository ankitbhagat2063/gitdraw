(() => {
    const style = document.createElement('style');
    style.textContent = '.cell.out-of-range { opacity: 0.2; }';
    document.head.appendChild(style);

    const makeInput = label => {
        const input = document.createElement('input');
        input.type = 'date';
        input.className = 'select';
        input.title = label;
        input.setAttribute('aria-label', label);
        input.style.colorScheme = 'dark';
        input.style.backgroundImage = 'none';
        input.style.paddingRight = '8px';
        return input;
    };
    const from = makeInput('Start date');
    const to = makeInput('End date');
    els.yearSelect.after(from, to);

    const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()]
        .map(n => String(n).padStart(2, '0')).join('-');
    const inRange = (week, day) => {
        const d = iso(getDateForCell(week, day));
        return d >= from.value && d <= to.value;
    };

    updateCount = () => {
        const intensity = parseInt(els.intensitySlider.value);
        let total = 0;
        state.cells.forEach((level, key) => {
            const [week, day] = key.split('-').map(Number);
            if (inRange(week, day)) total += Math.max(1, Math.floor(intensity * level / 4));
        });
        els.commitCount.textContent = total.toLocaleString();
    };

    const apply = () => {
        document.querySelectorAll('.cell').forEach(c => {
            c.classList.toggle('out-of-range', !inRange(+c.dataset.week, +c.dataset.day));
        });
        updateCount();
        window.go.main.App.SetDateRange(from.value, to.value);
    };

    const resetToYear = () => {
        const year = els.yearSelect.value;
        from.min = to.min = from.value = year + '-01-01';
        from.max = to.max = to.value = year + '-12-31';
        apply();
    };

    const onPick = (changed, other) => () => {
        if (!changed.value || changed.value < changed.min || changed.value > changed.max) {
            changed.value = changed === from ? changed.min : changed.max;
        }
        if (from.value > to.value) other.value = changed.value;
        apply();
    };

    from.addEventListener('change', onPick(from, to));
    to.addEventListener('change', onPick(to, from));
    els.yearSelect.addEventListener('change', resetToYear);
    resetToYear();
})();
