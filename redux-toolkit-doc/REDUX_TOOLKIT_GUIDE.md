# Redux Toolkit - Guide Complet pour Débutants

## 📚 C'est quoi Redux Toolkit?

Redux Toolkit est la méthode officielle et recommandée pour écrire du code Redux. Il simplifie la gestion d'état dans vos applications React.

## 🎯 Pourquoi utiliser Redux Toolkit?

- ✅ Gestion d'état globale (accessible partout dans l'app)
- ✅ Code plus simple et moins verbeux
- ✅ Inclut les meilleurs pratiques par défaut
- ✅ Debugging facile avec Redux DevTools

---

## 🏗️ Structure de base

```
src/
├── store/
│   ├── store.js          # Configuration du store
│   └── slices/
│       └── counterSlice.js  # Slice (état + actions)
```

---

## 📝 Les Concepts Clés

### 1. **Store**
Le magasin qui contient tout l'état de votre application.

### 2. **Slice**
Une partie de votre état avec ses reducers et actions.

### 3. **Reducer**
Fonction qui modifie l'état.

### 4. **Action**
Événement qui déclenche un changement d'état.

---

## 🔧 Installation

```bash
npm install @reduxjs/toolkit react-redux
```

---

## 💻 Exemple Complet: Counter App

### Étape 1: Créer un Slice

**src/store/slices/counterSlice.js**
```javascript
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    }
  }
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
```

### Étape 2: Configurer le Store

**src/store/store.js**
```javascript
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});
```

### Étape 3: Connecter le Store à React

**src/main.jsx**
```javascript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
```

### Étape 4: Utiliser dans un Composant

**src/components/Counter.jsx**
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, reset } from '../store/slices/counterSlice';

export default function Counter() {
  // Lire l'état
  const count = useSelector((state) => state.counter.value);
  
  // Dispatcher des actions
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
```

---

## 🌐 Exemple Avancé: Gestion d'Utilisateurs

### User Slice

**src/store/slices/userSlice.js**
```javascript
import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    users: [],
    loading: false,
    error: null
  },
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
    removeUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    },
    updateUser: (state, action) => {
      const index = state.users.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { addUser, removeUser, updateUser, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
```

---

## 🔄 Async Actions avec createAsyncThunk

Pour les appels API:

**src/store/slices/companiesSlice.js**
```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Action asynchrone
export const fetchCompanies = createAsyncThunk(
  'companies/fetchCompanies',
  async () => {
    const response = await fetch('https://fake-json-api.mock.beeceptor.com/companies');
    return response.json();
  }
);

const companiesSlice = createSlice({
  name: 'companies',
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default companiesSlice.reducer;
```

**Utilisation:**
```javascript
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCompanies } from '../store/slices/companiesSlice';

export default function Companies() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.companies);

  useEffect(() => {
    dispatch(fetchCompanies());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {data.map(company => (
        <div key={company.id}>{company.name}</div>
      ))}
    </div>
  );
}
```

---

## 🎣 Hooks Redux Toolkit

### useSelector
Lit l'état du store
```javascript
const value = useSelector((state) => state.counter.value);
```

### useDispatch
Envoie des actions
```javascript
const dispatch = useDispatch();
dispatch(increment());
```

---

## 📋 Best Practices

1. **Un slice par feature** (user, counter, products, etc.)
2. **Nommer vos actions clairement** (addUser, removeUser)
3. **Garder les reducers purs** (pas d'effets de bord)
4. **Utiliser createAsyncThunk** pour les appels API
5. **Organiser votre code** (store/, slices/, components/)

---

## 🔍 Debugging avec Redux DevTools

Installer l'extension Chrome/Firefox "Redux DevTools" pour voir:
- Tous les actions dispatchés
- L'état avant/après chaque action
- Time-travel debugging

---

## ✅ Checklist d'Implémentation

- [ ] Installer @reduxjs/toolkit et react-redux
- [ ] Créer le dossier store/slices
- [ ] Créer vos slices
- [ ] Configurer le store
- [ ] Wrapper l'app avec Provider
- [ ] Utiliser useSelector et useDispatch dans les composants

---

## 📚 Ressources

- [Documentation Officielle](https://redux-toolkit.js.org/)
- [Redux Essentials Tutorial](https://redux.js.org/tutorials/essentials/part-1-overview-app)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)

---

**Bon courage avec Redux Toolkit! 🚀**
