import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Send, Loader } from 'lucide-react';

const CreateRFP = () => {
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setLoading(true);
        try {
            const response = await api.post('/rfp/create', { rawText: input });
            navigate(`/rfp/${response.data._id}`);
        } catch (error) {
            console.error('Failed to create RFP', error);
            alert('Failed to create RFP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Create New RFP</h2>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                    <p className="text-gray-600 mb-6">
                        Describe your requirements in natural language. Our AI will structure it for you.
                        <br />
                        <span className="text-sm text-gray-400">Example: "I need 20 Dell laptops with 16GB RAM and 512GB SSD, delivered within 2 weeks."</span>
                    </p>

                    <form onSubmit={handleSubmit}>
                        <textarea
                            className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none mb-4"
                            placeholder="Type your requirements here..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={loading}
                        />

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={loading || !input.trim()}
                                className={`flex items-center px-6 py-3 rounded-lg text-white font-medium transition-colors ${loading || !input.trim()
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700'
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <Loader className="w-5 h-5 mr-2 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5 mr-2" />
                                        Generate RFP
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default CreateRFP;
