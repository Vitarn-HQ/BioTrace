import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Dna, CheckCircle, AlertTriangle, Leaf, Truck, Store, Search, Barcode } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8008'

function App() {
  const [products, setProducts] = useState([])
  const [traceData, setTraceData] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/products`)
      setProducts(response.data)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    }
  }

  const traceProduct = async (productId) => {
    setScanning(true)
    try {
      const response = await axios.post(`${API_URL}/trace`, { product_id: productId })
      setTraceData(response.data)
    } catch (error) {
      console.error('Trace failed:', error)
    } finally {
      setScanning(false)
    }
  }

  const supplyChainData = [
    { stage: 'Farm', duration: 2, quality: 98 },
    { stage: 'Processing', duration: 1, quality: 95 },
    { stage: 'Packaging', duration: 0.5, quality: 97 },
    { stage: 'Distribution', duration: 3, quality: 94 },
    { stage: 'Retail', duration: 1, quality: 96 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-lime-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Dna className="w-8 h-8 text-lime-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-lime-400 to-green-500 bg-clip-text text-transparent">
              BioTrace
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Leaf className="w-4 h-4 text-lime-400" />
            <span>DNA-Based Food Authenticity</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Verified Products</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">12,847</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Dna className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">DNA Samples</span>
            </div>
            <p className="text-3xl font-bold text-green-400">45,231</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Fraud Detected</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">234</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Store className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Partner Stores</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">1,567</p>
          </div>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">Trace Product</h2>
          <div className="flex gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter product ID or scan barcode..."
              className="flex-1 bg-[#0a0a0f] border border-lime-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-lime-500/60"
            />
            <button
              onClick={() => traceProduct(1)}
              disabled={scanning}
              className="px-6 py-3 bg-gradient-to-r from-lime-500 to-green-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
            >
              {scanning ? (
                <>
                  <Search className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Trace
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Trace Results */}
        {traceData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <h2 className="text-2xl font-bold text-green-400">Authentic Product Verified</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Product</p>
                <p className="text-xl font-bold text-white">{traceData.product}</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Origin</p>
                <p className="text-xl font-bold text-white">{traceData.origin}</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">DNA Match</p>
                <p className="text-xl font-bold text-lime-400">{traceData.dna_match}%</p>
              </div>
            </div>
            <div className="space-y-4">
              {traceData.supply_chain.map((stage, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-lime-500/20 rounded-full flex items-center justify-center">
                    {stage.icon === 'Leaf' && <Leaf className="w-5 h-5 text-lime-400" />}
                    {stage.icon === 'Truck' && <Truck className="w-5 h-5 text-lime-400" />}
                    {stage.icon === 'Store' && <Store className="w-5 h-5 text-lime-400" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{stage.location}</p>
                    <p className="text-sm text-gray-400">{stage.date}</p>
                  </div>
                  <span className="text-sm text-lime-400">{stage.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Supply Chain Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">Supply Chain Quality</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={supplyChainData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="stage" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #84cc16' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Bar dataKey="quality" fill="#84cc16" name="Quality Score" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">Recent Traces</h2>
          <div className="space-y-4">
            {products.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-lime-500/20 rounded-xl p-6 cursor-pointer hover:border-lime-500/40 transition-colors"
                onClick={() => traceProduct(product.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Barcode className="w-5 h-5 text-lime-400" />
                      <span className="font-semibold">{product.name}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${product.verified ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {product.verified ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{product.origin} - {product.category}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">DNA Match</p>
                    <p className="text-2xl font-bold text-lime-400">{product.dna_match}%</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
