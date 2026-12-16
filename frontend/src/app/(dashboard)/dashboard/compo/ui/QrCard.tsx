
"use client";

import { useState } from "react";
import {
    Copy,
    Check,
    Download,
    ExternalLink,
    QrCode,
} from "lucide-react";

interface QrCardProps {
    qrDataUri: string;
    reviewLink: string;
}

export default function QrCard({
    qrDataUri,
    reviewLink,
}: QrCardProps) {
    const [copied, setCopied] = useState(false);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(reviewLink);
            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <QrCode size={20} />
                </div>

                <div>
                    <h3 className="font-semibold text-foreground">
                        Your Review QR Code
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Let customers scan and leave a review.
                    </p>
                </div>
            </div>

            <div className="mt-6 flex flex-col items-center">
                {/* QR Image */}
                <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
                    {qrDataUri ? (
                        <img
                            src={qrDataUri}
                            alt="Google review QR code"
                            className="size-44 object-contain sm:size-52"
                        />
                    ) : (
                        <div className="flex size-44 items-center justify-center text-sm text-muted-foreground sm:size-52">
                            QR unavailable
                        </div>
                    )}
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                    Scan this QR code to leave a review
                </p>
            </div>
 
            <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-foreground">
                    Google Review Link
                </label>

                <div className="flex min-w-0 items-center gap-2 rounded-xl border border-input bg-muted/50 p-2">
                    <p className="min-w-0 flex-1 truncate px-2 text-xs text-muted-foreground">
                        {reviewLink}
                    </p>

                    <button
                        type="button"
                        onClick={copyLink}
                        className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        {copied ? (
                            <>
                                <Check size={14} />
                                Copied
                            </>
                        ) : (
                            <>
                                <Copy size={14} />
                                Copy link
                            </>
                        )}
                    </button>
                </div>
            </div>
 
            <a
                href="/api/qr/download"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
                <Download size={17} />
                Download PNG
            </a>
        </div>
    );
}
