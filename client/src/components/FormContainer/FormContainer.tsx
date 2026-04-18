import * as React from 'react'
import { serverUrl } from '../../helpers/Constants';
import axios from 'axios';
import { FaLink, FaPaperPlane } from 'react-icons/fa';

interface IFormContainerProps {
    updateReloadState: () => void;
}

const FormContainer: React.FunctionComponent<IFormContainerProps> = (props) => {

    const { updateReloadState } = props;
    const [fullUrl, setFullUrl] = React.useState<string>("");
    const [submitting, setSubmitting] = React.useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.post(`${serverUrl}/shorturl`, {
                fullUrl: fullUrl
            });
            setFullUrl("");
            updateReloadState();
        } catch (error) {
            console.log(error);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-[1px]">
                <div className="relative rounded-2xl bg-[#0f172a]/90 backdrop-blur-xl p-8 sm:p-10">
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />

                    <div className="relative">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                <FaLink className="text-white text-sm" />
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white">Shorten Your URL</h2>
                        </div>
                        <p className="text-gray-400 mb-6 ml-[52px]">Paste your long link below to create a short, shareable URL</p>

                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="flex-1 relative">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                        <FaLink className="text-gray-500 text-sm" />
                                    </div>
                                    <input
                                        type="url"
                                        placeholder="https://example.com/your-very-long-url"
                                        required
                                        className="w-full pl-10 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 text-sm"
                                        value={fullUrl}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullUrl(e.target.value)}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                                >
                                    <FaPaperPlane className={`text-sm ${submitting ? 'animate-pulse' : ''}`} />
                                    {submitting ? 'Shortening...' : 'Shorten URL'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FormContainer