import React from 'react';
import { scanBarData } from '../data/mockData.js';
import { VscHistory } from 'react-icons/vsc';
import { IoMdClose, IoIosArrowDown } from 'react-icons/io';
import { HiOutlineSearchCircle, HiOutlineMap, HiOutlineBeaker, HiOutlineClipboardCheck, HiOutlineDocumentText } from 'react-icons/hi';
import Sidebar from '../components/sidebar';

const ScanBar = () => {
  
  const { progress, status, scanDetails, activityLogs, findings } = scanBarData;

  const steps = [
    { id: 1, label: "Spidering", icon: HiOutlineSearchCircle },
    { id: 2, label: "Mapping", icon: HiOutlineMap },
    { id: 3, label: "Testing", icon: HiOutlineBeaker },
    { id: 4, label: "Validating", icon: HiOutlineClipboardCheck },
    { id: 5, label: "Reporting", icon: HiOutlineDocumentText },
  ];

  return (
    <div className='flex bg-white dark:bg-gray-950'>
      <Sidebar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8 flex justify-center items-center font-sans w-full">
        <div className="w-full max-w-7xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 mt-10">
          
       
          <div className="p-8 border-b border-gray-200 dark:border-gray-700 z-0 mb-5">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
             
              <div className="relative w-32 h-32 shrink-0">
                <div className="absolute inset-0 flex flex-col h-35 w-35 bg-gray-900 dark:bg-gray-950 rounded-full items-center justify-center">
                  <span className="text-3xl font-bold text-teal-500 dark:text-teal-400">{progress}%</span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest">In Progress</span>
                </div>
              </div>

              <div className="hidden lg:block w-px h-32 bg-gray-200 dark:bg-gray-700"></div>

              <div className="flex-1 w-full space-y-8">
               
               
                <div className="flex items-center justify-between gap-2 relative">
                  <div className="absolute top-4.5 left-5 right-5 h-[1.5px] bg-gray-200 dark:bg-gray-700"></div>
                  {steps.map((step, idx) => (
                    <div key={step.id} className="flex flex-col items-center gap-2">
                      <div className={`p-2 rounded-full transition-colors ${progress >= (idx + 1) * 20 ? 'bg-teal-500 dark:bg-teal-600 text-white ring-4 ring-teal-100 dark:ring-teal-900/50' : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 text-gray-300 dark:text-gray-500'}`}>
                        <step.icon className="text-xl" />
                      </div>
                      <span className={`text-[11px] font-medium ${progress >= (idx + 1) * 20 ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-500'}`}>{step.label}</span>
                    </div>
                  ))}
                </div>

              
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  {Object.entries(scanDetails).map(([key, value]) => (
                    <DetailItem key={key} label={key.replace(/([A-Z])/g, ' $1')} value={value} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          
          <div className="m-6 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${status === "Running..." ? "bg-teal-500 animate-pulse" : "bg-red-500 dark:bg-red-400"}`}></div>
                <span className="font-bold text-gray-700 dark:text-gray-100 text-sm">Live Scan Console</span>
                <div className="ml-4 flex items-center gap-1 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-[10px] text-gray-500 dark:text-gray-400">
                  <VscHistory /> <span>{status}</span>
                </div>
              </div>
              <div className="flex gap-3 text-gray-400 dark:text-gray-500"><IoIosArrowDown /><IoMdClose className="text-lg cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-colors" /></div>
            </div>

            <div className="flex flex-col md:flex-row h-96 bg-white dark:bg-gray-800">
             
              <div className="flex-[1.5] border-r border-gray-200 dark:border-gray-700 overflow-y-auto p-6 font-mono text-[13px] text-gray-600 dark:text-gray-400 space-y-4">
                {activityLogs.length > 0 ? activityLogs.map((log, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: `<span class="text-gray-400 dark:text-gray-500">[${log.time}]</span> ${log.text}` }} />
                )) : <p className="text-gray-400 dark:text-gray-500">Waiting for logs...</p>}
              </div>

              
              <div className="flex-1 bg-gray-50 dark:bg-gray-700/30 overflow-y-auto p-4 space-y-4">
                <h3 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase mb-2">Finding Log</h3>
                {findings.map((f, i) => (
                  <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between mb-2">
                      <span className={`${f.severityColor} text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase`}>{f.severity}</span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">{f.time}</span>
                    </div>
                    <h4 className="text-[13px] font-bold mb-1 text-gray-900 dark:text-gray-100">{f.title}</h4>
                    <p className="text-teal-600 dark:text-teal-400 text-[11px] font-mono truncate">{f.path}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value, valueColor = "text-gray-900" }) => (
  <div className="flex flex-col">
    <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium uppercase">{label}</span>
    <span className={`text-[13px] font-bold ${valueColor} dark:text-gray-100`}>{value}</span>
  </div>
);

export default ScanBar;