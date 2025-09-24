import { X, CheckCircle, AlertCircle } from 'lucide-react'

function Notification({ message, type = 'success', onClose }) {
  return (
    <div className={`notification ${type}`}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        maxWidth: '300px'
      }}>
        {type === 'success' && <CheckCircle size={20} style={{ color: '#48bb78' }} />}
        {type === 'error' && <AlertCircle size={20} style={{ color: '#f56565' }} />}
        
        <span style={{ 
          flex: 1, 
          fontSize: '14px', 
          fontWeight: '600',
          color: '#2d3748'
        }}>
          {message}
        </span>
        
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#666',
            padding: '4px'
          }}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

export default Notification