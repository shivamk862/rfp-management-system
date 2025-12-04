import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from '../components/Layout';
import { FileText, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    const [rfps, setRfps] = useState([]);

    useEffect(() => {
        fetchRFPs();
    }, []);

    const fetchRFPs = async () => {
        try {
            const response = await api.get('/rfp');
            setRfps(response.data);
        } catch (error) {
            console.error('Failed to fetch RFPs', error);
        }
    };

    return (
        <Layout>
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
                    <p className="text-gray-500 mt-1">Overview of your RFP activities</p>
                </div>
                <Link
                    to="/create-rfp"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                >
                    <FileText className="w-4 h-4 mr-2" />
                    New RFP
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rfps.map((rfp) => (
                    <div key={rfp._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${rfp.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                                    rfp.status === 'SENT' ? 'bg-blue-100 text-blue-800' :
                                        'bg-gray-100 text-gray-800'
                                }`}>
                                {rfp.status}
                            </span>
                            <span className="text-xs text-gray-400">
                                {new Date(rfp.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">{rfp.title}</h3>
                        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{rfp.rawInputText}</p>

                        <Link
                            to={`/rfp/${rfp._id}`}
                            className="text-blue-600 text-sm font-medium hover:text-blue-800 flex items-center"
                        >
                            View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                ))}
            </div>

            {rfps.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500">No RFPs found. Create your first one!</p>
                </div>
            )}
        </Layout>
    );
};

export default Dashboard;
