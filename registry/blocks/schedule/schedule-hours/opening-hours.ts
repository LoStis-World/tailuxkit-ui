export type OpeningSpan = { from: string; to: string };

export type OpeningDay = { day: string; hours: OpeningSpan[] };

export type OpeningException = {
    label: string;
    hours: string;
    from?: string;
    to?: string;
};

export type OpeningStatus = {
    today: number;
    minute: number;
    open: boolean;
    exception?: string;
    until?: string;
    next?: { day: number; from: string };
};

const DAY = 24 * 60;
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function toMinutes(time: string): number {
    const [hours, minutes = '0'] = time.split(':');

    return hours.trim() === '' ? NaN : Number(hours) * 60 + Number(minutes);
}

export function spanMinutes({ from, to }: OpeningSpan): [number, number] {
    const start = toMinutes(from);
    const end = toMinutes(to);

    return [start, end <= start ? end + DAY : end];
}

export function placeTime(
    date: Date,
    timeZone?: string,
): { day: number; minute: number; date: string } | null {
    try {
        const parts = Object.fromEntries(
            new Intl.DateTimeFormat('en-GB', {
                timeZone: timeZone || undefined,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                weekday: 'short',
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23',
            })
                .formatToParts(date)
                .map(({ type, value }) => [type, value]),
        );

        return {
            day: WEEKDAYS.indexOf(parts.weekday),
            minute: Number(parts.hour) * 60 + Number(parts.minute),
            date: `${parts.year}-${parts.month}-${parts.day}`,
        };
    } catch {
        return null;
    }
}

function shiftDate(date: string, days: number): string {
    const shifted = new Date(`${date}T00:00:00Z`);

    shifted.setUTCDate(shifted.getUTCDate() + days);

    return shifted.toISOString().slice(0, 10);
}

export function openingStatus(
    days: OpeningDay[],
    date: Date,
    timeZone?: string,
    exceptions: OpeningException[] = [],
): OpeningStatus | null {
    const now = placeTime(date, timeZone);

    if (!now || days.length !== 7) {
        return null;
    }

    const { day: today, minute } = now;
    const exceptionIn = (ahead: number) => {
        const day = shiftDate(now.date, ahead);

        return exceptions.find(
            ({ from, to }) => from && day >= from && day <= (to || from),
        );
    };
    const exception = exceptionIn(0);

    if (exception) {
        return { today, minute, open: false, exception: exception.hours };
    }

    for (const [day, offset, ahead] of [
        [today, 0, 0],
        [(today + 6) % 7, DAY, -1],
    ]) {
        if (exceptionIn(ahead)) {
            continue;
        }

        for (const span of days[day].hours) {
            const [start, end] = spanMinutes(span);

            if (minute + offset >= start && minute + offset < end) {
                return { today, minute, open: true, until: span.to };
            }
        }
    }

    for (let ahead = 0; ahead <= 7; ahead++) {
        if (exceptionIn(ahead)) {
            break;
        }

        const day = (today + ahead) % 7;
        const next = [...days[day].hours]
            .sort((a, b) => toMinutes(a.from) - toMinutes(b.from))
            .find(({ from }) => ahead > 0 || toMinutes(from) > minute);

        if (next) {
            return {
                today,
                minute,
                open: false,
                next: { day, from: next.from },
            };
        }
    }

    return { today, minute, open: false };
}
