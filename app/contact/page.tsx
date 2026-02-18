'use client';

import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaTerminal } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrbjdwgz";

export default function ContactPage() {
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'SENT' | 'ERROR'>('IDLE');
  const [formData, setFormData] = useState({
    sender_id: '',
    protocol: '',
    payload: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SENDING');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          'SENDER_ID': formData.sender_id,
          'PROTOCOL_SUBJECT': formData.protocol,
          'PAYLOAD_MESSAGE': formData.payload,
        }),
      });

      if (response.ok) {
        setStatus('SENT');
        setFormData({ sender_id: '', protocol: '', payload: '' });
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  const statusColor =
    status === 'SENT'
      ? 'text-green-500'
      : status === 'SENDING'
      ? 'text-orange-500'
      : status === 'ERROR'
      ? 'text-red-500'
      : 'text-cyan-400';

  const isFormDisabled = status === 'SENDING' || status === 'SENT';

  return (
    <section className="min-h-screen flex items-center justify-center bg-zinc-950 text-white font-mono px-4 py-20">
      <div className="relative z-10 max-w-3xl mx-auto p-8 border-2 border-cyan-900 bg-zinc-900/40 backdrop-blur-md shadow-2xl shadow-cyan-900/10 w-full">

        {/* SYSTEM HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold tracking-tighter text-cyan-400 flex items-center gap-3">
            <FaTerminal className="text-sm" /> 
            BENTLEY_BOND // INQUIRY_PORTAL
          </h1>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-900/50"></div>
            <div className="w-3 h-3 rounded-full bg-orange-900/50"></div>
            <div className="w-3 h-3 rounded-full bg-cyan-900/50"></div>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-6 border-b border-zinc-800 pb-4">
          <span className="text-zinc-400">ENCRYPTION:</span> AES-256-GCM | <span className="text-zinc-400">STATUS:</span>{' '}
          <span className={statusColor}>SYSTEM_{status}</span>
        </p>

        {/* DATA TRANSMISSION FORM */}
        <div className="mb-8 p-6 border border-zinc-800 bg-zinc-950/50">
          <p className="text-xs uppercase tracking-widest text-cyan-600 mb-6 font-bold">
            {'>'} INITIALIZE_HANDSHAKE:
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">SENDER_ENTITY</label>
                <input
                  type="text"
                  name="sender_id"
                  value={formData.sender_id}
                  onChange={handleInputChange}
                  placeholder="NAME / ORGANIZATION"
                  className="w-full bg-zinc-900 border border-zinc-800 p-3 text-sm text-cyan-100 placeholder-zinc-700 focus:border-cyan-500 focus:outline-none transition-colors"
                  required
                  disabled={isFormDisabled}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">COMM_PROTOCOL</label>
                <input
                  type="text"
                  name="protocol"
                  value={formData.protocol}
                  onChange={handleInputChange}
                  placeholder="PROJECT_TYPE / SUBJECT"
                  className="w-full bg-zinc-900 border border-zinc-800 p-3 text-sm text-cyan-100 placeholder-zinc-700 focus:border-cyan-500 focus:outline-none transition-colors"
                  required
                  disabled={isFormDisabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest ml-1">DATA_PAYLOAD</label>
              <textarea
                name="payload"
                value={formData.payload}
                onChange={handleInputChange}
                placeholder="DEFINE_SCOPE_OF_INQUIRY..."
                rows={5}
                className="w-full bg-zinc-900 border border-zinc-800 p-3 text-sm text-cyan-100 placeholder-zinc-700 focus:border-cyan-500 focus:outline-none resize-none transition-colors"
                required
                disabled={isFormDisabled}
              />
            </div>

            <button
              type="submit"
              className={`w-full py-4 uppercase tracking-[0.3em] text-xs font-black transition-all flex items-center justify-center gap-3 ${
                status === 'SENT'
                  ? 'bg-green-500/10 text-green-500 border border-green-500'
                  : status === 'SENDING'
                  ? 'bg-cyan-500/10 text-cyan-500 animate-pulse border border-cyan-500'
                  : status === 'ERROR'
                  ? 'bg-red-500/10 text-red-500 border border-red-500'
                  : 'bg-white text-zinc-950 hover:bg-cyan-400 transition-all'
              }`}
              disabled={isFormDisabled}
            >
              <FaPaperPlane className="text-[10px]" />
              {status === 'SENDING'
                ? 'TRANSMITTING...'
                : status === 'SENT'
                ? 'TRANSMISSION_SUCCESS'
                : status === 'ERROR'
                ? 'TRANSMISSION_FAILURE'
                : 'EXECUTE_SEND'}
            </button>
          </form>
        </div>

        {/* FOOTER LINKS */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-zinc-600">
          <div className="flex gap-6">
            <Link
              href="https://github.com/lgg6bentley"
              target="_blank"
              className="hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <FaGithub /> GITHUB_REPOSITORY
            </Link>
            <Link
              href="https://www.linkedin.com/in/bentley-bond-89b39a375/"
              target="_blank"
              className="hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <FaLinkedin /> LINKEDIN_NETWORK
            </Link>
          </div>
          <p>©2026_BENTLEY_BOND</p>
        </div>
      </div>
    </section>
  );
}
