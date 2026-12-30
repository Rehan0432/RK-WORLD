// File: frontend/components/MarkdownText.js
// Kaam: React component MarkdownText: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/ChatInterface.js, frontend/components/PlannerForm.js
// Export: export default MarkdownText.

// AI ke jawab me aane wale markdown symbols (**, *, ##, |, ---) ko saaf text me badalta hai.
// Koi library nahi chahiye. props: text

// Kahan call hota hai: clean: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function clean(value): ye kaam karta hai
function clean(value) {
    // return: String(value || "").replace( /\\([*_#|`-])/g, "... wapas bhejte hain
    return String(value || "").replace(
        // hisaab / jodne ka agla hissa
        /\\([*_#|`-])/g,
        // argument: "$1"
        "$1",
    // call ka end: String().replace(...) ke arguments yahan khatam
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: inline: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// **bold**, *italic*, `code` ko tags me badalta hai; bacha hua * ya _ hata deta hai
function inline(value, keyPrefix) {
    // parts naam ka variable banate hain: clean(value).split( /(\*\*[^*]+\*\*|\*[^*\s][^*...
    const parts = clean(value).split(
        // hisaab / jodne ka agla hissa
        /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g,
    // call ka end: clean().split(...) ke arguments yahan khatam
    );
    // return: parts.map((part, i) => { if (!part) return null... wapas bhejte hain
    return parts.map((part, i) => {
        // if: agar !part to neeche ka kaam hota hai
        if (!part) return null;
        // key naam ka variable banate hain: keyPrefix + "-" + i
        const key = keyPrefix + "-" + i;
        // if: agar part.startsWith("**") && part.endsWith("**") && part.length > 4 to neeche ka kaam hota hai
        if (
            // part (upar ke call / list ka hissa)
            part.startsWith("**") &&
            // part (upar ke call / list ka hissa)
            part.endsWith("**") &&
            // part (upar ke call / list ka hissa)
            part.length > 4
        // if ka end
        )
            // return: screen par ye UI (JSX) dikhate hain
            return (
                // <strong> element: UI ka ek hissa
                <strong key={key}>
                    {/* JSX me value dikhate hain: part.slice(2, -2) */}
                    {part.slice(2, -2)}
                {/* </strong>: ye element yahan band hota hai */}
                </strong>
            // return ke UI / value ka end
            );
        // if: agar part.startsWith("*") && part.endsWith("*") && part.length > 2 to neeche ka kaam hota hai
        if (
            // part (upar ke call / list ka hissa)
            part.startsWith("*") &&
            // part (upar ke call / list ka hissa)
            part.endsWith("*") &&
            // part (upar ke call / list ka hissa)
            part.length > 2
        // if ka end
        )
            // return: screen par ye UI (JSX) dikhate hain
            return (
                // <em> element: UI ka ek hissa
                <em key={key}>
                    {/* JSX me value dikhate hain: part.slice(1, -1) */}
                    {part.slice(1, -1)}
                {/* </em>: ye element yahan band hota hai */}
                </em>
            // return ke UI / value ka end
            );
        // if: agar part.startsWith("`") && part.endsWith("`") && part.length > 2 to neeche ka kaam hota hai
        if (
            // part (upar ke call / list ka hissa)
            part.startsWith("`") &&
            // part (upar ke call / list ka hissa)
            part.endsWith("`") &&
            // part (upar ke call / list ka hissa)
            part.length > 2
        // if ka end
        )
            // return: screen par ye UI (JSX) dikhate hain
            return (
                // <code> element: UI ka ek hissa
                <code key={key}>
                    {/* JSX me value dikhate hain: part.slice(1, -1) */}
                    {part.slice(1, -1)}
                {/* </code>: ye element yahan band hota hai */}
                </code>
            // return ke UI / value ka end
            );
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <span> element: UI ka ek hissa
            <span key={key}>
                {/* JSX me value dikhate hain: part.replace( /\*+/g, "", ) */}
                {part.replace(
                    // hisaab / jodne ka agla hissa
                    /\*+/g,
                    // argument: ""
                    "",
                // call ka end: part.replace(...) ke arguments yahan khatam
                )}
            {/* </span>: ye element yahan band hota hai */}
            </span>
        // return ke UI / value ka end
        );
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: splitRow: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function splitRow(line): ye kaam karta hai
function splitRow(line) {
    // return: line .trim() .replace(/^\|/, "") .replace(/\|$/... wapas bhejte hain
    return line
        // chain: pichle result par .trim call karte hain
        .trim()
        // chain: pichle result par .replace call karte hain
        .replace(/^\|/, "")
        // chain: pichle result par .replace call karte hain
        .replace(/\|$/, "")
        // chain: pichle result par .split call karte hain
        .split("|")
        // .map: list ke items par kaam karta hai
        .map((cell) => cell.trim());
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: MarkdownText: dusri files me call hota hai -> frontend/components/ChatInterface.js, frontend/components/PlannerForm.js; export hota hai aur frontend/components/ChatInterface.js, frontend/components/PlannerForm.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function MarkdownText(
    // parameter: props
    props,
// function ka end
) {
    // lines naam ka variable banate hain: clean(props.text) .replace(/\r/g, "") .split("\n")
    const lines = clean(props.text)
        // chain: pichle result par .replace call karte hain
        .replace(/\r/g, "")
        // chain: pichle result par .split call karte hain
        .split("\n");
    // blocks naam ki list (array) banate hain
    const blocks = [];
    // i naam ka variable banate hain: 0
    let i = 0;

    // loop: baar baar chalta hai
    while (i < lines.length) {
        // line naam ka variable banate hain: lines[i]
        const line = lines[i];
        // trimmed naam ka variable banate hain: line.trim()
        const trimmed = line.trim();

        // if: agar !trimmed to neeche ka kaam hota hai
        if (!trimmed) {
            // i me nayi value rakhte hain
            i += 1;
            // continue;
            continue;
        // if block ka end
        }

        // if: agar /^(-{3,}|\*{3,}|_{3,})$/.test( trimmed, ) to neeche ka kaam hota hai
        if (
            // hisaab / jodne ka agla hissa
            /^(-{3,}|\*{3,}|_{3,})$/.test(
                // argument: trimmed
                trimmed,
            // call ka end: .test(...) ke arguments yahan khatam
            )
        // if ka end
        ) {
            // blocks.push ko call karte hain
            blocks.push(
                // <hr> (self-closing) element: UI ka ek hissa
                <hr key={"b" + i} />,
            // call ka end: blocks.push(...) ke arguments yahan khatam
            );
            // i me nayi value rakhte hain
            i += 1;
            // continue;
            continue;
        // if block ka end
        }

        // heading naam ka variable banate hain: trimmed.match( /^(#{1,6})\s+(.*)$/, )
        const heading = trimmed.match(
            // hisaab / jodne ka agla hissa
            /^(#{1,6})\s+(.*)$/,
        // call ka end: trimmed.match(...) ke arguments yahan khatam
        );
        // if: agar heading to neeche ka kaam hota hai
        if (heading) {
            // level naam ka variable banate hain: Math.min( heading[1].length + 1, 5, )
            const level = Math.min(
                // heading (upar ke call / list ka hissa)
                heading[1].length + 1,
                // argument: 5
                5,
            // call ka end: Math.min(...) ke arguments yahan khatam
            );
            // Tag naam ka variable banate hain: "h" + level
            const Tag = "h" + level;
            // blocks.push ko call karte hain
            blocks.push(
                // <Tag> element: UI ka ek hissa
                <Tag key={"b" + i}>
                    {/* JSX me value dikhate hain: inline( heading[2].replace( /#+\s*$/,... */}
                    {inline(
                        // heading (upar ke call / list ka hissa)
                        heading[2].replace(
                            // hisaab / jodne ka agla hissa
                            /#+\s*$/,
                            // argument: ""
                            "",
                        // call ka end: heading.2.replace(...) ke arguments yahan khatam
                        ),
                        // value: "h"
                        "h" + i,
                    // call ka end: inline(...) ke arguments yahan khatam
                    )}
                {/* </Tag>: ye element yahan band hota hai */}
                </Tag>,
            // call ka end: blocks.push(...) ke arguments yahan khatam
            );
            // i me nayi value rakhte hain
            i += 1;
            // continue;
            continue;
        // if block ka end
        }

        // if: agar trimmed.startsWith("|") to neeche ka kaam hota hai
        if (trimmed.startsWith("|")) {
            // rows naam ki list (array) banate hain
            const rows = [];
            // loop: baar baar chalta hai
            while (
                // i (upar ke call / list ka hissa)
                i < lines.length &&
                // lines (upar ke call / list ka hissa)
                lines[i]
                    // chain: pichle result par .trim call karte hain
                    .trim()
                    // chain: pichle result par .startsWith call karte hain
                    .startsWith("|")
            // if block ka end
            ) {
                // rows.push ko call karte hain
                rows.push(lines[i]);
                // i me nayi value rakhte hain
                i += 1;
            // loop ka end
            }
            // body naam ka variable banate hain: rows.filter( (row) => !/^\|?\s*:?-{2,}:?\s*(\|\...
            const body = rows.filter(
                // argument: (row) => !/^\|?\s*:?-{2,}:?\s*(\|\s*:...
                (row) =>
                    // !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*...
                    !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(
                        // row (upar ke call / list ka hissa)
                        row.trim(),
                    // call ka end: .test(...) ke arguments yahan khatam
                    ),
            // call ka end: rows.filter(...) ke arguments yahan khatam
            );
            // if: agar body.length > 0 to neeche ka kaam hota hai
            if (body.length > 0) {
                // head naam ka variable banate hain: splitRow( body[0], )
                const head = splitRow(
                    // body (upar ke call / list ka hissa)
                    body[0],
                // call ka end: splitRow(...) ke arguments yahan khatam
                );
                // blocks.push ko call karte hain
                blocks.push(
                    // <div> element: UI ka ek hissa, class "md-table"
                    <div
                        // className: is element par CSS class lagate hain ("md-table")
                        className="md-table"
                        // key: list ke har item ki alag pehchaan
                        key={"b" + i}
                    // tag ka end: <div> ke props yahan khatam
                    >
                        {/* <table> element: UI ka ek hissa */}
                        <table>
                            {/* <thead> element: UI ka ek hissa */}
                            <thead>
                                {/* <tr> element: UI ka ek hissa */}
                                <tr>
                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                    {head.map(
                                        // argument: ( cell, c, ) => ( <th key={ c } > {in...
                                        (
                                            // parameter: cell
                                            cell,
                                            // parameter: c
                                            c,
                                        // function ka end
                                        ) => (
                                            // <th> element: UI ka ek hissa
                                            <th
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // c (upar ke call / list ka hissa)
                                                    c
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <th> ke props yahan khatam
                                            >
                                                {/* JSX me value dikhate hain: inline( cell, "th" + i + c, ) */}
                                                {inline(
                                                    // argument: cell
                                                    cell,
                                                    // value: "th"
                                                    "th" +
                                                        // i (upar ke call / list ka hissa)
                                                        i +
                                                        // c (upar ke call / list ka hissa)
                                                        c,
                                                // call ka end: inline(...) ke arguments yahan khatam
                                                )}
                                            {/* </th>: ye element yahan band hota hai */}
                                            </th>
                                        // function ka end
                                        ),
                                    // call ka end: head.map(...) ke arguments yahan khatam
                                    )}
                                {/* </tr>: ye element yahan band hota hai */}
                                </tr>
                            {/* </thead>: ye element yahan band hota hai */}
                            </thead>
                            {/* <tbody> element: UI ka ek hissa */}
                            <tbody>
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {body
                                    // .slice: list ke items par kaam karta hai
                                    .slice(
                                        // argument: 1
                                        1,
                                    // call ka end: body.slice(...) ke arguments yahan khatam
                                    )
                                    // .map: list ke items par kaam karta hai
                                    .map(
                                        // argument: ( row, r, ) => ( <tr key={ r } > {spl...
                                        (
                                            // parameter: row
                                            row,
                                            // parameter: r
                                            r,
                                        // function ka end
                                        ) => (
                                            // <tr> element: UI ka ek hissa
                                            <tr
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // r (upar ke call / list ka hissa)
                                                    r
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <tr> ke props yahan khatam
                                            >
                                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                                {splitRow(
                                                    // argument: row
                                                    row,
                                                // call ka end: splitRow(...) ke arguments yahan khatam
                                                ).map(
                                                    // argument: ( cell, c, ) => ( <td key={ c } > {in...
                                                    (
                                                        // parameter: cell
                                                        cell,
                                                        // parameter: c
                                                        c,
                                                    // function ka end
                                                    ) => (
                                                        // <td> element: UI ka ek hissa
                                                        <td
                                                            // key: list ke har item ki alag pehchaan
                                                            key={
                                                                // c (upar ke call / list ka hissa)
                                                                c
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                        // tag ka end: <td> ke props yahan khatam
                                                        >
                                                            {/* JSX me value dikhate hain: inline( cell, "td" + r + c, ) */}
                                                            {inline(
                                                                // argument: cell
                                                                cell,
                                                                // value: "td"
                                                                "td" +
                                                                    // r (upar ke call / list ka hissa)
                                                                    r +
                                                                    // c (upar ke call / list ka hissa)
                                                                    c,
                                                            // call ka end: inline(...) ke arguments yahan khatam
                                                            )}
                                                        {/* </td>: ye element yahan band hota hai */}
                                                        </td>
                                                    // function ka end
                                                    ),
                                                // call ka end: splitRow().map(...) ke arguments yahan khatam
                                                )}
                                            {/* </tr>: ye element yahan band hota hai */}
                                            </tr>
                                        // function ka end
                                        ),
                                    // call ka end: body.slice().map(...) ke arguments yahan khatam
                                    )}
                            {/* </tbody>: ye element yahan band hota hai */}
                            </tbody>
                        {/* </table>: ye element yahan band hota hai */}
                        </table>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>,
                // call ka end: blocks.push(...) ke arguments yahan khatam
                );
            // if block ka end
            }
            // continue;
            continue;
        // if block ka end
        }

        // if: agar /^([-*•]|\d+[.)])\s+/.test( trimmed, ) to neeche ka kaam hota hai
        if (
            // hisaab / jodne ka agla hissa
            /^([-*•]|\d+[.)])\s+/.test(
                // argument: trimmed
                trimmed,
            // call ka end: .test(...) ke arguments yahan khatam
            )
        // if ka end
        ) {
            // ordered naam ka variable banate hain: /^\d+[.)]/.test( trimmed, )
            const ordered =
                // hisaab / jodne ka agla hissa
                /^\d+[.)]/.test(
                    // argument: trimmed
                    trimmed,
                // call ka end: .test(...) ke arguments yahan khatam
                );
            // items naam ki list (array) banate hain
            const items = [];
            // loop: baar baar chalta hai
            while (
                // i (upar ke call / list ka hissa)
                i < lines.length &&
                // hisaab / jodne ka agla hissa
                /^([-*•]|\d+[.)])\s+/.test(
                    // lines (upar ke call / list ka hissa)
                    lines[i].trim(),
                // call ka end: .test(...) ke arguments yahan khatam
                ) &&
                // hisaab / jodne ka agla hissa
                /^\d+[.)]/.test(
                    // lines (upar ke call / list ka hissa)
                    lines[i].trim(),
                // call ka end: .test(...) ke arguments yahan khatam
                ) === ordered
            // if block ka end
            ) {
                // items.push ko call karte hain
                items.push(
                    // lines (upar ke call / list ka hissa)
                    lines[i]
                        // chain: pichle result par .trim call karte hain
                        .trim()
                        // chain: pichle result par .replace call karte hain
                        .replace(
                            // hisaab / jodne ka agla hissa
                            /^([-*•]|\d+[.)])\s+/,
                            // argument: ""
                            "",
                        // call ka end: lines.i.trim().replace(...) ke arguments yahan khatam
                        ),
                // call ka end: items.push(...) ke arguments yahan khatam
                );
                // i me nayi value rakhte hain
                i += 1;
            // loop ka end
            }
            // list naam ka variable banate hain: items.map( (item, n) => ( <li key={n}> {inline(...
            const list = items.map(
                // argument: (item, n) => ( <li key={n}> {inline( ...
                (item, n) => (
                    // <li> element: UI ka ek hissa
                    <li key={n}>
                        {/* JSX me value dikhate hain: inline( item, "li" + i + n, ) */}
                        {inline(
                            // argument: item
                            item,
                            // value: "li"
                            "li" +
                                // i (upar ke call / list ka hissa)
                                i +
                                // n (upar ke call / list ka hissa)
                                n,
                        // call ka end: inline(...) ke arguments yahan khatam
                        )}
                    {/* </li>: ye element yahan band hota hai */}
                    </li>
                // function ka end
                ),
            // call ka end: items.map(...) ke arguments yahan khatam
            );
            // blocks.push ko call karte hain
            blocks.push(
                // ordered (upar ke call / list ka hissa)
                ordered ? (
                    // <ol> element: UI ka ek hissa
                    <ol key={"b" + i}>
                        {/* JSX me value dikhate hain: list */}
                        {list}
                    {/* </ol>: ye element yahan band hota hai */}
                    </ol>
                // call ka end: blocks.push(...) ke arguments yahan khatam
                ) : (
                    // <ul> element: UI ka ek hissa
                    <ul key={"b" + i}>
                        {/* JSX me value dikhate hain: list */}
                        {list}
                    {/* </ul>: ye element yahan band hota hai */}
                    </ul>
                // ye bracket upar ke block / call ko band karta hai
                ),
            // call ka end: blocks.push(...) ke arguments yahan khatam
            );
            // continue;
            continue;
        // if block ka end
        }

        // paragraph naam ki list (array) banate hain
        const paragraph = [];
        // loop: baar baar chalta hai
        while (
            // i (upar ke call / list ka hissa)
            i < lines.length &&
            // lines (upar ke call / list ka hissa)
            lines[i].trim() &&
            // !/^(#{1,6}\s|\||(-{3,}|\*{3,}|_{3,})$|([-*•]|\d...
            !/^(#{1,6}\s|\||(-{3,}|\*{3,}|_{3,})$|([-*•]|\d+[.)])\s+)/.test(
                // lines (upar ke call / list ka hissa)
                lines[i].trim(),
            // call ka end: .test(...) ke arguments yahan khatam
            )
        // loop ka end
        ) {
            // paragraph.push ko call karte hain
            paragraph.push(
                // lines (upar ke call / list ka hissa)
                lines[i].trim(),
            // call ka end: paragraph.push(...) ke arguments yahan khatam
            );
            // i me nayi value rakhte hain
            i += 1;
        // loop ka end
        }
        // blocks.push ko call karte hain
        blocks.push(
            // <p> element: UI ka ek hissa
            <p key={"b" + i}>
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {paragraph.map(
                    // argument: (text, n) => ( <span key={n}> {n > 0 ...
                    (text, n) => (
                        // <span> element: UI ka ek hissa
                        <span key={n}>
                            {/* ternary: n > 0 ke hisaab se alag UI dikhta hai */}
                            {n > 0 ? (
                                // <br> (self-closing) element: UI ka ek hissa
                                <br />
                            // JSX ke andar wale JS expression ka end
                            ) : null}
                            {/* JSX me value dikhate hain: inline( text, "p" + i + "-" + n, ) */}
                            {inline(
                                // argument: text
                                text,
                                // value: "p"
                                "p" +
                                    // i (upar ke call / list ka hissa)
                                    i +
                                    // value: "-"
                                    "-" +
                                    // n (upar ke call / list ka hissa)
                                    n,
                            // call ka end: inline(...) ke arguments yahan khatam
                            )}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    // function ka end
                    ),
                // call ka end: paragraph.map(...) ke arguments yahan khatam
                )}
            {/* </p>: ye element yahan band hota hai */}
            </p>,
        // call ka end: blocks.push(...) ke arguments yahan khatam
        );
    // loop ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "md-text"
        <div className="md-text">
            {/* JSX me value dikhate hain: blocks */}
            {blocks}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
