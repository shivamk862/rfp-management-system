import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import { RefreshCw, Award } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Comparison = () => {
    const { id } = useParams();
    const [proposals, setProposals] = useState([]);
    const [comparison, setComparison] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchProposals();
    }, [id]);

    const fetchProposals = async () => {
        try {
            const response = await api.get(`/proposals/${id}`);
            setProposals(response.data);
        } catch (error) {
            console.error('Failed to fetch proposals', error);
        }
    };

    const generateComparison = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/proposals/compare/${id}`);
            setComparison(response.data.comparison);
        } catch (error) {
            console.error('Failed to generate comparison', error);
            alert('Failed to generate comparison');
        } finally {
            setLoading(false);
        }
    };

    const checkEmails = async () => {
        setLoading(true);
        try {
            await api.post('/email/check');
            fetchProposals();
            alert('Checked for new emails!');
        } catch (error) {
            console.error('Failed to check emails', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Proposal Comparison</h2>
                <div className="space-x-3">
                    <button
                        onClick={checkEmails}
                        disabled={loading}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 flex items-center inline-flex disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        {loading ? 'Checking...' : 'Check Emails'}
                    </button>
                    <button
                        onClick={generateComparison}
                        disabled={loading || proposals.length === 0}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center inline-flex"
                    >
                        <Award className="w-4 h-4 mr-2" />
                        {loading ? 'Analyzing...' : 'Generate AI Comparison'}
                    </button>
                </div>
            </div>

            {/* Proposals Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Vendor</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Total Price</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Delivery</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Warranty</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Payment Terms</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {proposals.map((p) => (
                                <tr key={p._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{p.vendorId?.name || 'Unknown'}</td>
                                    <td className="px-6 py-4 text-green-600 font-medium">${p.totalPrice?.toLocaleString()}</td>
                                    <td className="px-6 py-4">{p.deliveryDays} days</td>
                                    <td className="px-6 py-4">{p.warranty}</td>
                                    <td className="px-6 py-4">{p.paymentTerms}</td>
                                </tr>
                            ))}
                            {proposals.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                        No proposals received yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* AI Comparison Result */}
            {comparison && (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <Award className="w-6 h-6 text-purple-600 mr-2" />
                        AI Recommendation
                    </h3>
                    <div className="prose max-w-none">
                        <ReactMarkdown>{comparison}</ReactMarkdown>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default Comparison;
