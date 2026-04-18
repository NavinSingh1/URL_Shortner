import * as React from 'react';
import { UrlData } from '../../interface/UrlData';
import { serverUrl } from '../../helpers/Constants';
import axios from 'axios';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaCopy, FaTrashAlt, FaLink, FaMousePointer, FaExternalLinkAlt, FaQrcode, FaTimes, FaDownload } from 'react-icons/fa';
import { QRCodeSVG } from 'qrcode.react';

interface IDataTableProps {
    data: UrlData[];
    updateReloadState: () => void;
    loading: boolean;
}

const DataTable: React.FunctionComponent<IDataTableProps> = ({ data, updateReloadState, loading }) => {
    const [qrModalUrl, setQrModalUrl] = React.useState<string | null>(null);
    const [qrModalShortCode, setQrModalShortCode] = React.useState<string>("");
    const qrRef = React.useRef<HTMLDivElement>(null);

    const getShortUrl = (shortCode: string) => `${serverUrl}/shortUrl/${shortCode}`;

    const copyToClipboard = async (url: string) => {
        try {
            await navigator.clipboard.writeText(getShortUrl(url));
            toast.success("URL copied to clipboard!", {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        } catch (error) {
            toast.error("Failed to copy URL!", {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });
            console.log(error);
        }
    };

    const deleteUrl = async (id: string) => {
        try {
            await axios.delete(`${serverUrl}/shortUrl/${id}`);
            toast.success("URL deleted successfully!", {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });
            updateReloadState();
        } catch (error) {
            toast.error("Failed to delete URL!", {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });
            console.log(error);
        }
    };

    const handleVisitLink = (shortCode: string) => {
        window.open(getShortUrl(shortCode), "_blank");
        setTimeout(() => {
            updateReloadState();
        }, 1500);
    };

    const handleShowQr = (fullUrl: string, shortCode: string) => {
        setQrModalUrl(fullUrl);
        setQrModalShortCode(shortCode);
    };

    const handleDownloadQr = () => {
        if (!qrRef.current) return;
        const svg = qrRef.current.querySelector('svg');
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx?.drawImage(img, 0, 0);
            const pngUrl = canvas.toDataURL('image/png');
            const downloadLink = document.createElement('a');
            downloadLink.href = pngUrl;
            downloadLink.download = `qr-${qrModalShortCode}.png`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        };

        img.src = 'data:image/svg+xml;base64,' + btoa(Array.from(new TextEncoder().encode(svgData), (b) => String.fromCharCode(b)).join(''));
    };

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white/5 rounded-xl p-6 animate-pulse">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-white/10" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-white/10 rounded w-3/4" />
                                    <div className="h-3 bg-white/10 rounded w-1/3" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 animate-float">
                        <FaLink className="text-3xl text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">No links yet</h3>
                    <p className="text-gray-400 max-w-md mx-auto">
                        Shorten your first URL above to see it appear here. Track clicks, copy links, and manage all your URLs in one place.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
            <ToastContainer />

            {/* Section Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-white">Your Links</h3>
                    <p className="text-sm text-gray-400">{data.length} link{data.length !== 1 ? 's' : ''} created</p>
                </div>
            </div>

            {/* Links List */}
            <div className="space-y-3">
                {data.map((item, index) => (
                    <div
                        key={item._id}
                        className="group bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 hover:bg-white/[0.08] hover:border-indigo-500/30 transition-all duration-300"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            {/* Link Icon */}
                            <div className="hidden sm:flex w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 items-center justify-center shrink-0">
                                <FaLink className="text-indigo-400 text-sm" />
                            </div>

                            {/* Link Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-indigo-400 font-medium text-sm">
                                        snipurl/{item.shortUrl}
                                    </span>
                                </div>
                                <p
                                    className="text-gray-400 text-sm truncate"
                                    title={item.fullUrl}
                                >
                                    {item.fullUrl}
                                </p>
                            </div>

                            {/* Clicks Badge */}
                            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 shrink-0">
                                <FaMousePointer className="text-purple-400 text-xs" />
                                <span className="text-sm font-medium text-gray-300">{item.clicks}</span>
                                <span className="text-xs text-gray-500">clicks</span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 shrink-0">
                                {/* Click Me - Visit Button */}
                                <button
                                    onClick={() => handleVisitLink(item.shortUrl)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-200 cursor-pointer"
                                    title="Open short URL in new tab"
                                >
                                    <FaExternalLinkAlt className="text-[10px]" />
                                    Click Me
                                </button>

                                {/* QR Code Button */}
                                <button
                                    onClick={() => handleShowQr(item.fullUrl, item.shortUrl)}
                                    className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-green-400 hover:bg-green-500/10 hover:border-green-500/30 transition-all duration-200 cursor-pointer"
                                    title="Show QR Code"
                                >
                                    <FaQrcode className="text-sm" />
                                </button>

                                {/* Copy Button */}
                                <button
                                    onClick={() => copyToClipboard(item.shortUrl)}
                                    className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all duration-200 cursor-pointer"
                                    title="Copy short URL"
                                >
                                    <FaCopy className="text-sm" />
                                </button>

                                {/* Delete Button */}
                                <button
                                    onClick={() => deleteUrl(item._id)}
                                    className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-200 cursor-pointer"
                                    title="Delete URL"
                                >
                                    <FaTrashAlt className="text-sm" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* QR Code Modal */}
            {qrModalUrl && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
                    onClick={() => setQrModalUrl(null)}
                >
                    <div
                        className="relative bg-[#1e293b] border border-white/10 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setQrModalUrl(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                        >
                            <FaTimes />
                        </button>

                        {/* Header */}
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/20 flex items-center justify-center mb-3">
                                <FaQrcode className="text-green-400 text-lg" />
                            </div>
                            <h3 className="text-lg font-bold text-white">QR Code</h3>
                            <p className="text-sm text-gray-400 mt-1">Scan to open the link</p>
                        </div>

                        {/* QR Code */}
                        <div ref={qrRef} className="flex justify-center mb-4">
                            <div className="bg-white p-4 rounded-xl">
                                <QRCodeSVG
                                    value={qrModalUrl}
                                    size={200}
                                    bgColor="#ffffff"
                                    fgColor="#1e293b"
                                    level="H"
                                />
                            </div>
                        </div>

                        {/* Short URL Display */}
                        <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-center mb-5">
                            <p className="text-sm text-indigo-400 font-medium truncate">{qrModalUrl}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                            <button
                                onClick={handleDownloadQr}
                                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 rounded-xl font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer"
                            >
                                <FaDownload className="text-xs" />
                                Download PNG
                            </button>
                            <button
                                onClick={() => copyToClipboard(qrModalShortCode)}
                                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer"
                            >
                                <FaCopy className="text-xs" />
                                Copy
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataTable;
