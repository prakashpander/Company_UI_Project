import React from 'react'

const ScanbarConsole = () => {
  return (
    <>
     <div>
              <div className="m-6 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-scroll shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${status === "Running..." ? "bg-teal-500 animate-pulse" : "bg-red-500 dark:bg-red-400"}`}></div>
                  <span className="font-bold text-gray-700 dark:text-gray-100 text-sm">Live Scan Console</span>
                  <div className="ml-4 flex items-center gap-1 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-[10px] text-gray-500 dark:text-gray-400">
                    <VscHistory /> <span>{status}</span>
                  </div>
                </div>
                <div className="flex gap-3 text-gray-400 dark:text-gray-500"><IoIosArrowDown/><IoMdClose className="text-lg cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-colors"/></div>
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
    </>
  )
}

export default ScanbarConsole