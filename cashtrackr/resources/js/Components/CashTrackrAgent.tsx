import React, {useRef, useState} from 'react';
import {useChat} from '@ai-sdk/react';
import {DefaultChatTransport} from "ai";
import {toast} from "react-toastify";
import {router} from "@inertiajs/react";
import type {ReactNode} from 'react';

type Props = {
    budgetId: number,
    name: string,
}

function renderInlineMarkdown(text: string): ReactNode[] {
    const tokenPattern = /(\*\*.+?\*\*|__.+?__|~~.+?~~|`[^`]+`|\*[^*]+\*|_[^_]+_|\[[^\]]+\]\([^)]+\))/g;

    return text.split(tokenPattern).filter(Boolean).map((token, index) => {
        if ((token.startsWith('**') && token.endsWith('**')) || (token.startsWith('__') && token.endsWith('__'))) {
            return <strong key={index} className="font-semibold text-slate-900">{token.slice(2, -2)}</strong>;
        }

        if (token.startsWith('~~') && token.endsWith('~~')) {
            return <del key={index}>{token.slice(2, -2)}</del>;
        }

        if (token.startsWith('`') && token.endsWith('`')) {
            return <code key={index}
                         className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[0.9em]">{token.slice(1, -1)}</code>;
        }

        if ((token.startsWith('*') && token.endsWith('*')) || (token.startsWith('_') && token.endsWith('_'))) {
            return <em key={index}>{token.slice(1, -1)}</em>;
        }

        const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
            const [, label, href] = linkMatch;
            const safeHref = /^(https?:\/\/|mailto:|\/|#)/i.test(href) ? href : undefined;

            return safeHref
                ? <a key={index} href={safeHref} target={safeHref.startsWith('http') ? '_blank' : undefined}
                     rel="noreferrer"
                     className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2">{label}</a>
                : <span key={index}>{label}</span>;
        }

        return token;
    });
}

function MarkdownResponse({content}: { content: string }) {
    const lines = content.replace(/\r\n?/g, '\n').split('\n');
    const blocks: ReactNode[] = [];
    let index = 0;

    while (index < lines.length) {
        const line = lines[index].trim();
        if (!line) {
            index++;
            continue;
        }

        if (line.startsWith('```') || line.startsWith('~~~')) {
            const fence = line.slice(0, 3);
            const code: string[] = [];
            index++;
            while (index < lines.length && !lines[index].trim().startsWith(fence)) code.push(lines[index++]);
            if (index < lines.length) index++;
            blocks.push(<pre key={`code-${index}`}
                             className="my-2 overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 text-xs leading-5 text-slate-100"><code>{code.join('\n')}</code></pre>);
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
            const level = heading[1].length;
            const className = level <= 2 ? 'mt-2 text-base font-bold text-slate-900' : 'mt-2 text-sm font-semibold text-slate-900';
            blocks.push(<p key={`heading-${index}`} className={className}>{renderInlineMarkdown(heading[2])}</p>);
            index++;
            continue;
        }

        if (/^([-*_])\1\1+$/.test(line.replace(/\s/g, ''))) {
            blocks.push(<hr key={`rule-${index}`} className="my-2 border-slate-300"/>);
            index++;
            continue;
        }

        if (/^>\s?/.test(line)) {
            const quote: string[] = [];
            while (index < lines.length && /^>\s?/.test(lines[index].trim())) quote.push(lines[index++].trim().replace(/^>\s?/, ''));
            blocks.push(<blockquote key={`quote-${index}`}
                                    className="my-2 border-l-2 border-amber-400 pl-3 text-slate-600">{quote.map((entry, i) =>
                <p key={i}>{renderInlineMarkdown(entry)}</p>)}</blockquote>);
            continue;
        }

        const listMatch = line.match(/^\s*([-*+] |\d+\. )(.*)$/);
        if (listMatch) {
            const ordered = /^\d+\./.test(line);
            const items: string[] = [];
            while (index < lines.length) {
                const item = lines[index].match(/^\s*([-*+] |\d+\. )(.*)$/);
                if (!item || /^\d+\./.test(lines[index].trim()) !== ordered) break;
                items.push(item[2]);
                index++;
            }
            const ListTag = ordered ? 'ol' : 'ul';
            blocks.push(<ListTag key={`list-${index}`}
                                 className={`my-1 space-y-1 pl-5 ${ordered ? 'list-decimal' : 'list-disc'}`}>{items.map((item, i) =>
                <li key={i} className="pl-0.5">{renderInlineMarkdown(item)}</li>)}</ListTag>);
            continue;
        }

        const paragraph: string[] = [line];
        index++;
        while (index < lines.length && lines[index].trim() && !/^(#{1,6})\s|^```|^~~~|^>\s?|^([-*+] |\d+\. )/.test(lines[index].trim())) paragraph.push(lines[index++].trim());
        blocks.push(<p key={`paragraph-${index}`} className="my-1 whitespace-pre-wrap">{paragraph.map((entry, i) =>
            <span key={i}>{i > 0 && <br/>}{renderInlineMarkdown(entry)}</span>)}</p>);
    }

    return <div className="space-y-1">{blocks}</div>;
}


export default function CashTrackrAgent({budgetId, name}: Props) {

    const [input, setInput] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const {sendMessage, messages, setMessages, status} = useChat({
        transport: new DefaultChatTransport({
            api: `/dashboard/budgets/${budgetId}/chat`,
        }),
        onFinish: ({message}) => {
            const expenseCreated = message.parts.some(part => {
                // if (!part?.output) return null;
                // return part?.output.startsWith('[EXPENSE_CREATED]')

                const isAddExpenseTool = part.type === 'tool-AddExpense';
                const finished = 'state' in part && part.state === 'output-available';


                return isAddExpenseTool && finished;
            });

            if (expenseCreated) {
                toast.success('Gasto registrado correctamente');
                router.reload({only: ['expenses', 'budget']});
            }
        }
    });

    const suggestions = [
        '¿En qué categorías gasto más en este presupuesto?',
        '¿Qué patrones encuentras en mis gastos registrados?',
        '¿Cuáles son mis gastos más altos y frecuentes?',
        '¿Qué recomendaciones de ahorro puedes darme según mis gastos?',
    ];

    const askSuggestion = (question: string) => {
        sendMessage({text: question});
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsScanning(true);

        setMessages(prev => [
            ...prev,
            {
                id: crypto.randomUUID(),
                role: 'user' as const,
                content: 'Ticket de Compra subido',
                parts: [
                    {type: 'text' as const, text: 'Ticket de Compra subido'}
                ]
            }
        ])

        try {

            const csrfToken = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.getAttribute('content');
            const formData = new FormData();
            formData.append('image', file);
            formData.append('message', `Analiza este ticket`);

            const response = await fetch(`/dashboard/budgets/${budgetId}/scan-ticket`, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': csrfToken || '',
                    'Accept': 'application/json'
                },
                credentials: 'same-origin',
                body: formData
            });


            const data = await response.json();

            setMessages(prev => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: 'assistant' as const,
                    content: data.message,
                    parts: [
                        {type: 'text' as const, text: data.message}
                    ]
                }
            ]);

            if (data.success) {
                toast.success(data.message);
                router.reload();
            }

        } catch (error) {
            console.log("Error al procesar el Ticket: ", error)

            setMessages(prev => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: 'assistant' as const,
                    content: 'Error al procesar el Ticket. Intenta de nuevo.',
                    parts: [
                        {type: 'text' as const, text: 'Error al procesar el Ticket. Intenta de nuevo.'}
                    ]
                }
            ])
        } finally {
            setIsScanning(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }

    }

    const isBusy = status === "streaming" || status === 'submitted' || isScanning;

    return (
        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-linear-to-r from-slate-50 to-white px-4 py-5 sm:px-6">
                <div className="flex items-start gap-3">
                    <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-sm font-bold text-white">
                        IA
                    </div>
                    <div className="min-w-0">
                        <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Tu asistente
                            financiero</h2>
                        <p className="mt-1 text-sm leading-5 text-slate-500">Consulta tus gastos, encuentra patrones o
                            registra un gasto con un mensaje.</p>
                    </div>
                </div>
            </div>

            <div className="space-y-3 px-4 py-4 sm:px-6">
                {messages.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4">
                        <p className="text-sm font-semibold text-slate-700">Puedes empezar con una pregunta como:</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {suggestions.map((question) => (
                                <button
                                    key={question}
                                    type="button"
                                    onClick={() => askSuggestion(question)}
                                    className="rounded-full border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium leading-4 text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-sm"
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {messages.map(m => (
                    <div
                        key={m.id}
                        className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[80%] ${m.role === 'user'
                            ? 'ml-auto rounded-br-md bg-amber-500 text-white'
                            : 'mr-auto rounded-bl-md bg-slate-100 text-slate-800'
                        }`}
                    >
                        {m.parts.map((part, i) => {
                            if (part.type !== 'text') return null;

                            const text = part.text.replace('[EXPENSE_CREATED]', '').trim();

                            if (!text) return null;

                            return (
                                <div className="text-sm leading-6" key={i}>
                                    <strong
                                        className="mb-1 block font-semibold">{m.role === 'user' ? name : 'CashTrackr IA'}</strong>
                                    <MarkdownResponse content={text}/>
                                </div>
                            )
                        })}
                    </div>
                ))}

                {isScanning && (
                    <div className="bg-gray-100 mr-auto max-w-[80%] lg:max-w-[60%] p-3 rounded-lg">
                        <p className="text-xl">
                            <strong>CashTrackr IA:</strong>Analizando ticket...
                        </p>
                    </div>
                )}
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    if (input.trim()) {
                        sendMessage({text: input});
                        setInput('');
                    }
                }}
                className="border-t border-slate-100 bg-slate-50/60 px-4 py-4 sm:px-6"
            >
                <label htmlFor={`cashtrackr-agent-input-${budgetId}`} className="sr-only">Escribe tu consulta</label>
                <textarea
                    id={`cashtrackr-agent-input-${budgetId}`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Pregunta sobre tus gastos o escribe uno para registrarlo…"
                    rows={3}
                    disabled={isBusy}
                    className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100"
                />
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <button
                        type="submit"
                        disabled={isBusy || !input.trim()}
                        className="inline-flex min-h-10 items-center justify-center rounded-lg bg-purple-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1"
                    >
                        {status === 'streaming' ? 'Procesando...' : 'Consultar'}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            fileInputRef.current?.click();
                        }}
                        className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-amber-300 hover:bg-amber-50 focus:outline-none focus:ring-4 focus:ring-amber-100 disabled:opacity-50"
                    >
                        {isScanning ? 'Escaneando...' : 'Subir Ticket'}
                    </button>
                </div>
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                />
            </form>
        </section>
    )
        ;
}
