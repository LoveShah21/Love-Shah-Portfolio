"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Shield, ShieldAlert, Cpu, AlertTriangle, HelpCircle, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Task {
    id: number;
    name: string;
    status: "queued" | "processing" | "completed" | "error";
    processedBy?: number;
}

interface Worker {
    id: number;
    status: "idle" | "locking" | "working" | "done";
    currentTaskId?: number;
    color: string;
}

export default function ConcurrencyVisualizer() {
    const [isRunning, setIsRunning] = useState(false);
    const [useLock, setUseLock] = useState(true);
    const [workerCount, setWorkerCount] = useState(3);
    const [delay, setDelay] = useState(1500); // ms
    const [tasks, setTasks] = useState<Task[]>([]);
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [logs, setLogs] = useState<string[]>([]);
    const [raceAlerts, setRaceAlerts] = useState<string[]>([]);
    const [completedCount, setCompletedCount] = useState(0);

    const taskCounter = useRef(0);
    const workersRef = useRef<Worker[]>([]);
    const tasksRef = useRef<Task[]>([]);

    const colors = React.useMemo(() => [
        "border-blue-500 text-blue-400",
        "border-purple-500 text-purple-400",
        "border-emerald-500 text-emerald-400",
        "border-amber-500 text-amber-400",
        "border-pink-500 text-pink-400",
        "border-cyan-500 text-cyan-400"
    ], []);

    const addLog = useCallback((msg: string) => {
        setLogs(prev => [msg, ...prev.slice(0, 14)]);
    }, []);

    const allocateTask = useCallback((workerId: number, taskId: number) => {
        // Set task status to processing
        setTasks(prev => {
            const updated = prev.map((t): Task => t.id === taskId ? { ...t, status: "processing", processedBy: workerId } : t);
            tasksRef.current = updated;
            return updated;
        });

        // Set worker status to working
        setWorkers(prev => {
            const updated = prev.map((w): Worker => w.id === workerId ? { ...w, status: "working", currentTaskId: taskId } : w);
            workersRef.current = updated;
            return updated;
        });

        addLog(`[Thread-${workerId}] Mutex Lock Acquired. Processing Task #${taskId}...`);

        // Task processing delay
        setTimeout(() => {
            // Free the thread and task
            setTasks(prev => {
                const target = prev.find(t => t.id === taskId);
                if (target && target.status === "error") return prev; // Keep error visually

                const updated = prev.map((t): Task => t.id === taskId ? { ...t, status: "completed" } : t);
                tasksRef.current = updated;
                return updated;
            });

            setWorkers(prev => {
                const updated = prev.map((w): Worker => w.id === workerId ? { ...w, status: "idle", currentTaskId: undefined } : w);
                workersRef.current = updated;
                return updated;
            });

            setCompletedCount(prev => prev + 1);
            addLog(`[Thread-${workerId}] Task #${taskId} completed. Mutex Lock Released.`);
        }, delay);
    }, [addLog, delay]);

    // Initialize tasks and workers
    const handleReset = useCallback(() => {
        setIsRunning(false);
        taskCounter.current = 0;
        
        // Initial queue of tasks
        const initialTasks: Task[] = Array.from({ length: 6 }, () => {
            taskCounter.current += 1;
            return {
                id: taskCounter.current,
                name: `Task #${taskCounter.current}`,
                status: "queued"
            };
        });

        // Initialize workers
        const initialWorkers: Worker[] = Array.from({ length: workerCount }, (_, i) => ({
            id: i,
            status: "idle",
            color: colors[i % colors.length]
        }));

        setTasks(initialTasks);
        setWorkers(initialWorkers);
        setLogs([`[System] Initialized visualizer with ${workerCount} worker threads. Lock safety: ${useLock ? "ENABLED" : "DISABLED"}.`]);
        setRaceAlerts([]);
        setCompletedCount(0);

        workersRef.current = initialWorkers;
        tasksRef.current = initialTasks;
    }, [workerCount, useLock, colors]);

    // Run once on load and whenever workerCount changes
    useEffect(() => {
        const timer = setTimeout(() => {
            handleReset();
        }, 0);
        return () => clearTimeout(timer);
    }, [workerCount, handleReset]);

    // Handle simulation ticks
    useEffect(() => {
        if (!isRunning) return;

        // Periodic additions to the task queue
        const taskInterval = setInterval(() => {
            if (tasksRef.current.filter(t => t.status === "queued").length >= 8) return;
            
            taskCounter.current += 1;
            const newTask: Task = {
                id: taskCounter.current,
                name: `Task #${taskCounter.current}`,
                status: "queued"
            };

            setTasks(prev => {
                const updated = [...prev, newTask];
                tasksRef.current = updated;
                return updated;
            });
            addLog(`[Queue] Pushed new request: Task #${taskCounter.current}`);
        }, 3000);

        // Workers scheduler tick loop
        const workerInterval = setInterval(() => {
            // Let each idle worker check for tasks
            workersRef.current.forEach((worker) => {
                if (worker.status !== "idle") return;
                
                // Fetch next available queued task
                const queuedTasks = tasksRef.current.filter(t => t.status === "queued");
                if (queuedTasks.length === 0) return;

                // Pick task
                const targetTask = queuedTasks[0];

                if (useLock) {
                    // MUTEX LOCK COMPLIANT PATH
                    // Lock-step picking: allocate task immediately to working state
                    allocateTask(worker.id, targetTask.id);
                } else {
                    // RACE CONDITION PATH
                    // Multiple threads try to allocate the task without a critical section check
                    // We introduce artificial latency to trigger simultaneous selection collisions
                    setWorkers(prev => {
                        const updated = prev.map((w): Worker => w.id === worker.id ? { ...w, status: "locking", currentTaskId: targetTask.id } : w);
                        workersRef.current = updated;
                        return updated;
                    });
                    
                    addLog(`[Thread-${worker.id}] Attempting to lock Task #${targetTask.id} without mutex...`);

                    setTimeout(() => {
                        // Check if another thread already processed or is processing this task
                        const freshTaskState = tasksRef.current.find(t => t.id === targetTask.id);
                        
                        if (freshTaskState && freshTaskState.status !== "queued") {
                            // COLLISION / RACE CONDITION DETECTED!
                            const collisionLog = `[CRITICAL RIVALRY] Thread-${worker.id} collided with Thread-${freshTaskState.processedBy} on Task #${targetTask.id}! Double allocation data corruption!`;
                            setRaceAlerts(prev => [...prev, `Double allocation on Task #${targetTask.id}!`]);
                            addLog(collisionLog);
                            
                            // Visual representation of task in error state
                            setTasks(prev => {
                                const updated = prev.map((t): Task => t.id === targetTask.id ? { ...t, status: "error", processedBy: worker.id } : t);
                                tasksRef.current = updated;
                                return updated;
                            });
                        } else {
                            // Lucky pick (normal execution but unsafe structure)
                            allocateTask(worker.id, targetTask.id);
                        }
                    }, 200 + Math.random() * 300); // Small thread jitter
                }
            });
        }, 400);

        return () => {
            clearInterval(taskInterval);
            clearInterval(workerInterval);
        };
    }, [isRunning, useLock, addLog, allocateTask]);

    return (
        <section className="bg-black text-white py-24 px-4 border-t border-zinc-900 relative">
            <div className="max-w-6xl mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
                            Engineering Playgrounds
                        </span>
                    </h2>
                    <p className="text-zinc-500 max-w-xl mx-auto text-sm sm:text-base">
                        Interactive, client-side architectural widgets showing systems-level concurrency, resource locks, and low-level debugging.
                    </p>
                </div>

                {/* Dashboard Panel */}
                <div className="bg-zinc-950/80 border border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
                    
                    {/* Visualizer Widget Title */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-6 mb-8 gap-4">
                        <div className="flex items-center gap-3">
                            <Cpu className="w-8 h-8 text-blue-400" />
                            <div>
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <span>Visualizer A: Thread-Safe Concurrency Conveyor</span>
                                </h3>
                                <p className="text-xs text-zinc-500 font-mono mt-0.5">
                                    Pthread Mutex Lock Simulation & Queue Allocations
                                </p>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap gap-3 items-center">
                            <Button
                                onClick={() => setIsRunning(!isRunning)}
                                className={`rounded-full px-5 py-2 text-xs font-semibold font-mono cursor-pointer flex items-center gap-1.5 ${
                                    isRunning 
                                    ? "bg-amber-600 hover:bg-amber-700 text-white" 
                                    : "bg-blue-600 hover:bg-blue-700 text-white"
                                }`}
                            >
                                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                <span>{isRunning ? "PAUSE SIM" : "START SIM"}</span>
                            </Button>
                            <Button
                                onClick={handleReset}
                                variant="outline"
                                className="rounded-full px-5 py-2 text-xs font-semibold font-mono border-zinc-800 hover:border-zinc-700 bg-transparent text-zinc-300 hover:text-white cursor-pointer flex items-center gap-1.5"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>RESET</span>
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* Simulation Visual Panel (8 columns) */}
                        <div className="lg:col-span-8 space-y-8">
                            
                            {/* Controls Configuration slider grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-zinc-900/20 border border-zinc-900 rounded-2xl p-5">
                                {/* Thread Count */}
                                <div>
                                    <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-2">
                                        Active Thread Count ({workerCount})
                                    </label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 6].map((num) => (
                                            <button
                                                key={num}
                                                disabled={isRunning}
                                                onClick={() => setWorkerCount(num)}
                                                className={`w-8 h-8 rounded-lg text-xs font-mono font-bold border transition-colors ${
                                                    workerCount === num
                                                        ? "bg-blue-500/10 border-blue-500/50 text-blue-400"
                                                        : "border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300 disabled:opacity-50"
                                                }`}
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Thread Process Delay */}
                                <div>
                                    <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-2">
                                        Task Duration ({(delay / 1000).toFixed(1)}s)
                                    </label>
                                    <input
                                        type="range"
                                        min="500"
                                        max="3000"
                                        step="250"
                                        value={delay}
                                        onChange={(e) => setDelay(Number(e.target.value))}
                                        className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
                                    />
                                </div>

                                {/* Lock Toggle */}
                                <div>
                                    <label className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-2">
                                        Concurrency Guard
                                    </label>
                                    <button
                                        onClick={() => {
                                            setUseLock(!useLock);
                                            addLog(`[System] Mutex lock guard toggled to: ${!useLock ? "ENABLED" : "DISABLED"}.`);
                                        }}
                                        className={`w-full py-1.5 px-3 rounded-lg text-xs font-mono font-bold border flex items-center justify-center gap-1.5 transition-colors ${
                                            useLock
                                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                                                : "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20 animate-pulse"
                                        }`}
                                    >
                                        {useLock ? <Shield className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                                        <span>{useLock ? "MUTEX LOCK ACTIVE" : "RACE CONDITIONS ON"}</span>
                                    </button>
                                </div>
                            </div>

                            {/* Conveyor Belt Queue visualization */}
                            <div className="bg-zinc-900/10 border border-zinc-900 rounded-3xl p-6 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-zinc-800/20 via-zinc-800/40 to-zinc-800/20" />
                                
                                <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-4">
                                    Conveyor Shared Queue: Task Queue Buffer
                                </h4>

                                <div className="flex gap-3 overflow-x-auto pb-4 pt-2 min-h-[90px] border-b border-zinc-900 mb-6">
                                    <AnimatePresence>
                                        {tasks.filter(t => t.status === "queued").map((task) => (
                                            <motion.div
                                                key={task.id}
                                                initial={{ opacity: 0, scale: 0.8, x: -30 }}
                                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                                exit={{ opacity: 0, scale: 0.8, y: 30 }}
                                                className="w-20 h-16 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col items-center justify-center shrink-0 relative shadow-md font-mono"
                                            >
                                                <span className="text-[10px] text-zinc-400 font-bold">{task.name}</span>
                                                <span className="text-[8px] text-zinc-600 mt-1 uppercase">Queued</span>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                    {tasks.filter(t => t.status === "queued").length === 0 && (
                                        <div className="flex items-center justify-center w-full h-16 text-xs text-zinc-600 font-mono italic">
                                            Queue buffer empty. Awaiting new requests...
                                        </div>
                                    )}
                                </div>

                                {/* Active Threads / Workers Processing Zone */}
                                <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-4">
                                    Operating System CPU Processing Cores: Active Threads
                                </h4>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {workers.map((worker) => {
                                        const workingTask = tasks.find(t => t.id === worker.currentTaskId);
                                        const isCollided = workingTask?.status === "error";

                                        return (
                                            <div
                                                key={worker.id}
                                                className={`border rounded-2xl p-4 bg-zinc-950 relative overflow-hidden transition-all duration-300 font-mono flex flex-col justify-between min-h-[110px] ${
                                                    isCollided 
                                                        ? "border-red-500/50 bg-red-950/5 text-red-400" 
                                                        : worker.status === "working" 
                                                            ? "border-blue-500/30 bg-zinc-900/10" 
                                                            : "border-zinc-900 text-zinc-600"
                                                }`}
                                            >
                                                <div>
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-[10px] font-bold">Thread #{worker.id}</span>
                                                        <span className={`w-2 h-2 rounded-full ${
                                                            isCollided 
                                                                ? "bg-red-500 animate-ping" 
                                                                : worker.status === "working" 
                                                                    ? "bg-blue-500 animate-pulse" 
                                                                    : "bg-zinc-800"
                                                        }`} />
                                                    </div>

                                                    <div className="text-xs font-semibold">
                                                        {isCollided ? (
                                                            <span className="text-red-400 uppercase tracking-tight flex items-center gap-1">
                                                                <AlertTriangle className="w-3.5 h-3.5" />
                                                                <span>CRASH / COLLISION</span>
                                                            </span>
                                                        ) : worker.status === "working" ? (
                                                            <span className="text-white">PROCESSING</span>
                                                        ) : worker.status === "locking" ? (
                                                            <span className="text-yellow-400 animate-pulse">ACQUIRING...</span>
                                                        ) : (
                                                            <span>IDLE</span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="text-[10px] text-zinc-500 mt-4 border-t border-zinc-900/50 pt-2">
                                                    {worker.currentTaskId ? (
                                                        <span className={isCollided ? "text-red-400 font-bold" : "text-zinc-300"}>
                                                            Task ID: #{worker.currentTaskId}
                                                        </span>
                                                    ) : (
                                                        <span>Waiting for task...</span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Logs and Analytics panel (4 columns) */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* Stats */}
                            <div className="bg-zinc-900/20 border border-zinc-900 rounded-2xl p-5 font-mono">
                                <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-3">
                                    Sim Stats
                                </h4>
                                <div className="space-y-2 text-xs">
                                    <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                                        <span className="text-zinc-400">Total Completed:</span>
                                        <span className="text-white font-bold">{completedCount}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                                        <span className="text-zinc-400">Lock Safety:</span>
                                        <span className={useLock ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                                            {useLock ? "COMPLIANT" : "MUTEX OFF"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-400">Critical Violations:</span>
                                        <span className={`font-bold ${raceAlerts.length > 0 ? "text-red-400" : "text-zinc-500"}`}>
                                            {raceAlerts.length}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Standard Thread Logs Terminal */}
                            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 font-mono text-[10px] h-[260px] flex flex-col">
                                <div className="flex justify-between items-center border-b border-zinc-900 pb-2 mb-3 shrink-0">
                                    <span className="text-zinc-500 flex items-center gap-1.5">
                                        <Terminal className="w-3.5 h-3.5" />
                                        <span>pthread_logs.log</span>
                                    </span>
                                    <span className="text-[8px] bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-600">
                                        STDOUT
                                    </span>
                                </div>
                                <div className="overflow-y-auto space-y-1.5 flex-1 pr-1 text-zinc-400 leading-normal scrollbar-none">
                                    {logs.map((log, i) => {
                                        let textClass = "text-zinc-400";
                                        if (log.includes("[CRITICAL")) textClass = "text-red-400 font-bold animate-pulse";
                                        else if (log.includes("[System")) textClass = "text-zinc-500 font-bold";
                                        else if (log.includes("completed")) textClass = "text-emerald-400";
                                        else if (log.includes("Processing")) textClass = "text-blue-400";
                                        
                                        return (
                                            <div key={i} className={`border-b border-zinc-900/20 pb-1 ${textClass}`}>
                                                {log}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Educational / Systems explanation card */}
                    <div className="mt-10 border-t border-zinc-900 pt-8 text-zinc-400 text-sm leading-relaxed max-w-4xl">
                        <h4 className="text-white font-bold mb-3 flex items-center gap-1.5">
                            <HelpCircle className="w-4 h-4 text-blue-400" />
                            <span>Behind the Visuals: Pthreads, Mutexes, and Shared Memory IPC</span>
                        </h4>
                        <p className="mb-4">
                            In a multi-threaded C/C++ runtime using <code>pthreads</code>, threads execute asynchronously in a shared address space. If multiple threads dequeue items from a shared buffer without coordination, a <strong>race condition</strong> occurs in the critical section. 
                        </p>
                        <p className="mb-4">
                            Toggling <strong>RACE CONDITIONS ON</strong> disables the mutex synchronization guard. Notice that multiple threads read the exact same memory offset, executing tasks redundantly or corrupting index pointers—simulating real-world double-deallocations or segmentation faults I’ve debugged in local pthread labs.
                        </p>
                        <p className="mb-4">
                            Enabling the <strong>MUTEX LOCK</strong> introduces sequential slot checking wrapping allocations in a thread-safe <code>pthread_mutex_lock()</code> block, ensuring precise task atomic isolation and absolute booking integrity under intensive load.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
