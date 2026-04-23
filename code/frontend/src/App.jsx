import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Drone, TreePine, MapPin, Battery, Activity, Leaf, Target, Satellite } from 'lucide-react'

function App() {
  const [drones, setDrones] = useState([
    { id: 1, name: 'Drone Alpha', status: 'active', battery: 85, treesPlanted: 245, location: 'Zone A' },
    { id: 2, name: 'Drone Beta', status: 'active', battery: 62, treesPlanted: 189, location: 'Zone B' },
    { id: 3, name: 'Drone Gamma', status: 'charging', battery: 30, treesPlanted: 312, location: 'Base' },
    { id: 4, name: 'Drone Delta', status: 'active', battery: 78, treesPlanted: 156, location: 'Zone C' },
  ])
  const [isOperating, setIsOperating] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isOperating) {
        setDrones(prev => prev.map(drone => ({
          ...drone,
          battery: drone.status === 'active' ? Math.max(0, drone.battery - 0.5) : Math.min(100, drone.battery + 2),
          treesPlanted: drone.status === 'active' ? drone.treesPlanted + Math.floor(Math.random() * 2) : drone.treesPlanted
        })))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isOperating])

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'from-green-500 to-emerald-500'
      case 'charging': return 'from-yellow-500 to-amber-500'
      case 'maintenance': return 'from-red-500 to-orange-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const getBatteryColor = (battery) => {
    if (battery > 50) return 'from-green-500 to-emerald-500'
    if (battery > 20) return 'from-yellow-500 to-amber-500'
    return 'from-red-500 to-orange-500'
  }

  const totalTrees = drones.reduce((acc, d) => acc + d.treesPlanted, 0)
  const activeDrones = drones.filter(d => d.status === 'active').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4"
          >
            TerraForm
          </motion.h1>
          <p className="text-gray-400 text-lg">Reforestation Drone Fleet Control & Telemetry</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Satellite className="w-5 h-5 text-green-400" />
                Fleet Overview
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isOperating ? 360 : 0 }}
                  transition={{ duration: 20, repeat: isOperating ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4"
                >
                  <Drone className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{totalTrees}</div>
                <div className="text-gray-400">Trees Planted</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Drone className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Active Drones</span>
                  </div>
                  <span className="text-green-400 text-sm">{activeDrones}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Battery className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm">Avg Battery</span>
                  </div>
                  <span className="text-emerald-400 text-sm">{(drones.reduce((acc, d) => acc + d.battery, 0) / drones.length).toFixed(0)}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-teal-400" />
                    <span className="text-sm">Fleet Status</span>
                  </div>
                  <span className={isOperating ? 'text-green-400' : 'text-gray-400'} text-sm>
                    {isOperating ? 'Operating' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-green-400" />
                Environmental Impact
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium">CO2 Absorbed</div>
                  <div className="text-lg font-bold text-green-400">12.5 tons</div>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <div className="text-sm font-medium">Area Reforested</div>
                  <div className="text-lg font-bold text-emerald-400">45 hectares</div>
                </div>
                <div className="p-3 bg-teal-500/10 rounded-lg border border-teal-500/20">
                  <div className="text-sm font-medium">Biodiversity</div>
                  <div className="text-lg font-bold text-teal-400">+23 species</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TreePine className="w-5 h-5 text-green-400" />
                Drone Fleet
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {drones.map((drone) => (
                  <motion.div
                    key={drone.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{drone.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor(drone.status)}`}>
                        {drone.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Location</span>
                        <span className="text-green-400">{drone.location}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Trees Planted</span>
                        <span className="text-emerald-400">{drone.treesPlanted}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Battery</span>
                        <span className="text-teal-400">{drone.battery.toFixed(0)}%</span>
                      </div>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${getBatteryColor(drone.battery)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${drone.battery}%` }}
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
                    >
                      View Telemetry
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">{drones.length}</div>
            <div className="text-gray-400 text-sm">Total Drones</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-emerald-400">{totalTrees}</div>
            <div className="text-gray-400 text-sm">Trees Planted</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-teal-400">AI</div>
            <div className="text-gray-400 text-sm">Fleet Control</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-lime-400">45ha</div>
            <div className="text-gray-400 text-sm">Area Covered</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
