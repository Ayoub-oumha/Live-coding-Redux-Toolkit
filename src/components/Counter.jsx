import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, reset } from '../store/slices/counterSlice';
import { store } from '../store/store';

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const history = useSelector((state) => state.counter.history);
  const dispatch = useDispatch();
  
  

 console.log(store.getState())

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Redux Counter Example</h2>
      
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '30px 0',
        color: count > 0 ? 'green' : count < 0 ? 'red' : 'black'
      }}>
        {count}
      </div>

      <div style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        marginBottom: '20px'
      }}>
        <button 
          onClick={() => dispatch(decrement())}
          style={{
            padding: '10px 20px',
            fontSize: '18px',
            cursor: 'pointer',
            backgroundColor: '#ff4444',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          -1
        </button>
        
        <button 
          onClick={() => dispatch(increment())}
          style={{
            padding: '10px 20px',
            fontSize: '18px',
            cursor: 'pointer',
            backgroundColor: '#44ff44',
            color: 'black',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          +1
        </button>
        
        <button 
          onClick={() => dispatch(incrementByAmount(5))}
          style={{
            padding: '10px 20px',
            fontSize: '18px',
            cursor: 'pointer',
            backgroundColor: '#4444ff',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          +5
        </button>
        
        <button 
          onClick={() => dispatch(reset())}
          style={{
            padding: '10px 20px',
            fontSize: '18px',
            cursor: 'pointer',
            backgroundColor: '#888',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          Reset
        </button>
      </div>

      {history.length > 0 && (
        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#f5f5f5',
          borderRadius: '5px'
        }}>
          <h3>History</h3>
          <ul style={{ maxHeight: '200px', overflowY: 'auto' }}>
            {history.map((item, index) => (
              <li key={index}>
                <strong>{item.action}</strong> → {item.value} 
                <span style={{ fontSize: '12px', color: '#666', marginLeft: '10px' }}>
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
