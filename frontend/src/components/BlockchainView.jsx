import { motion } from "framer-motion";
import { Link, Clock } from "lucide-react";

export default function BlockchainView({ blocks }) {
  return (
    <div className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747]">
      <h3 className="text-xl font-semibold mb-4 text-white flex items-center">
        <Link className="w-5 h-5 mr-2 text-blue-400" />
        Blockchain Ledger
      </h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {blocks.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No blocks yet</p>
        ) : (
          blocks.map((block, index) => (
            <motion.div
              key={block.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#0a0e27] rounded-lg p-4 border border-[#1e2747] hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-blue-400 font-mono">
                  Block #{blocks.length - index}
                </span>
                <div className="flex items-center text-xs text-gray-400">
                  <Clock className="w-3 h-3 mr-1" />
                  {new Date(block.timestamp).toLocaleString()}
                </div>
              </div>
              <div className="font-mono text-xs text-gray-300 break-all">
                <div className="mb-1">
                  <span className="text-gray-500">Hash: </span>
                  {block.txHash}
                </div>
                {block.previousHash && (
                  <div className="text-gray-500">
                    <span className="text-gray-500">Prev: </span>
                    {block.previousHash.slice(0, 16)}...
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

