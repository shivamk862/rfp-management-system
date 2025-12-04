import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Send, Check, BarChart2 } from 'lucide-react';

const RFPDetail = () => {
    const { id } = useParams();
    const [rfp, setRfp] = useState(null);
    const [vendors, setVendors] = useState([]);
    const [selectedVendors, setSelectedVendors] = useState([]);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        fetchRFP();
        fetchVendors();
    }, [id]);

    const fetchRFP = async () => {
        try {
            const response = await api.get(`/rfp/${id}`);
            setRfp(response.data);
        } catch (error) {
            console.error('Failed to fetch RFP', error);
        }
    };

    const fetchVendors = async () => {
        try {
            const response = await api.get('/vendor');
            setVendors(response.data);
        } catch (error) {
            console.error('Failed to fetch vendors', error);
        }
    };

    const toggleVendor = (vendorId) => {
        if (selectedVendors.includes(vendorId)) {
            setSelectedVendors(selectedVendors.filter(id => id !== vendorId));
        } else {
            setSelectedVendors([...selectedVendors, vendorId]);
        }
    };

    const handleSendRFP = async () => {
        if (selectedVendors.length === 0) return;
        setSending(true);
        try {
            await api.post('/email/send', { rfpId: id, vendorIds: selectedVendors });
            alert('RFP sent successfully to selected vendors!');
            fetchRFP();
        } catch (error) {
            console.error('Failed to send RFP', error);
            alert('Failed to send RFP');
        } finally {
            setSending(false);
        }
    };

    if (!rfp) return <Layout><div>Loading...</div></Layout>;

    return (
        <Layout>
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{rfp.title}</h2>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${rfp.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                            rfp.status === 'SENT' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                        }`}>
                        {rfp.status}
                    </span>
                </div>
                {rfp.status === 'SENT' && (
                    <Link
                        to={`/comparison/${id}`}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                    >
                        <BarChart2 className="w-4 h-4 mr-2" />
                        View Comparison
                    </Link>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* RFP Details */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold mb-4">Structured Requirements</h3>
                    <div className="bg-gray-50 p-4 rounded-lg overflow-auto max-h-96">
                        <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                            {JSON.stringify(rfp.structuredJson, null, 2)}
                        </pre>
                    </div>
                </div>

                {/* Vendor Selection */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold mb-4">Select Vendors</h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto mb-6">
                        {vendors.map((vendor) => (
                            <div
                                key={vendor._id}
                                onClick={() => toggleVendor(vendor._id)}
                                className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-colors ${selectedVendors.includes(vendor._id)
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-200 hover:border-blue-300'
                                    }`}
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{vendor.name}</p>
                                    <p className="text-sm text-gray-500">{vendor.email}</p>
                                </div>
                                {selectedVendors.includes(vendor._id) && (
                                    <Check className="w-5 h-5 text-blue-600" />
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={handleSendRFP}
                        disabled={sending || selectedVendors.length === 0}
                        className={`w-full py-3 rounded-lg text-white font-medium flex justify-center items-center ${sending || selectedVendors.length === 0
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {sending ? 'Sending...' : 'Send RFP to Selected Vendors'}
                        {!sending && <Send className="w-4 h-4 ml-2" />}
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default RFPDetail;
