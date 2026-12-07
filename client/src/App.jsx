import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [isRegister, setIsRegister] = useState(false);
  const [students, setStudents] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');

  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: ''
  });

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const loadStudents = async () => {
    try {
      const response = await axios.get(`${API}/students?search=${search}`);
      setStudents(response.data.data);
    } catch (error) {
      setMessage('Unable to load students');
    }
  };

  useEffect(() => {
    loadStudents();
  }, [search]);

  const handleAuth = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isRegister ? 'register' : 'login';

      const data = isRegister
        ? { username, email, password }
        : { email, password };

      const response = await axios.post(`${API}/auth/${endpoint}`, data);

      if (isRegister) {
        setMessage('Registration successful! Please login.');
        setIsRegister(false);
      } else {
        localStorage.setItem('token', response.data.token);
        setToken(response.data.token);
        setMessage('Login successful!');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Authentication failed');
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API}/students`, form, { headers });
      setForm({ name: '', rollNumber: '', email: '' });
      setMessage('Student added successfully!');
      loadStudents();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add student');
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;

    try {
      await axios.delete(`${API}/students/${id}`, { headers });
      setMessage('Student deleted successfully!');
      loadStudents();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Delete failed');
    }
  };

  const editStudent = async (student) => {
    const name = window.prompt('Enter student name:', student.name);
    if (!name) return;

    try {
      await axios.patch(
        `${API}/students/${student._id}`,
        { name },
        { headers }
      );

      setMessage('Student updated successfully!');
      loadStudents();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Update failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setMessage('Logged out successfully');
  };

  if (!token) {
    return (
      <div style={styles.container}>
        <div style={styles.loginCard}>
          <div style={styles.logo}>🎓</div>
          <h1 style={styles.title}>Student<br />Management System</h1>
          <p style={styles.subtitle}>Manage your student records in one place</p>

          <h2 style={styles.heading}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>

          <form onSubmit={handleAuth}>
            {isRegister && (
              <input
                style={styles.input}
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            )}

            <input
              style={styles.input}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button style={styles.button}>
              {isRegister ? 'Create Account' : 'Login'}
            </button>
          </form>

          <p style={styles.message}>{message}</p>

          <button
            style={styles.link}
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage('');
            }}
          >
            {isRegister
              ? 'Already have an account? Login'
              : 'New here? Create an account'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboard}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Student Management System</h1>
          <p style={styles.subtitle}>Dashboard / Student Records</p>
        </div>
        <button style={styles.logout} onClick={logout}>Logout</button>
      </header>

      <div style={styles.statsCard}>
        <p style={styles.subtitle}>TOTAL STUDENTS</p>
        <h1 style={styles.statNumber}>{students.length}</h1>
      </div>

      <h2 style={styles.heading}>Student Records</h2>

      <input
        style={styles.input}
        placeholder="🔍 Search students by name, roll number or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={styles.card}>
        <h2 style={styles.heading}>＋ Add New Student</h2>

        <form onSubmit={addStudent}>
          <input
            style={styles.input}
            placeholder="Student Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            style={styles.input}
            placeholder="Roll Number"
            value={form.rollNumber}
            onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
            required
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <button style={styles.button}>Add Student</button>
        </form>
      </div>

      <p style={styles.message}>{message}</p>

      <div style={styles.card}>
        <h2 style={styles.heading}>All Students ({students.length})</h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Roll Number</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td style={styles.td}>{student.name}</td>
                  <td style={styles.td}>{student.rollNumber}</td>
                  <td style={styles.td}>{student.email}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.editButton}
                      onClick={() => editStudent(student)}
                    >
                      Edit
                    </button>
                    {' '}
                    <button
                      style={styles.deleteButton}
                      onClick={() => deleteStudent(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4" style={styles.empty}>
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#08080d',
    color: '#ffffff',
    fontFamily: 'Arial, sans-serif',
    padding: '20px'
  },

  loginCard: {
    width: '100%',
    maxWidth: '420px',
    background: '#14141f',
    padding: '40px',
    borderRadius: '18px',
    border: '1px solid #292940',
    boxShadow: '0 15px 50px rgba(0,0,0,0.5)',
    textAlign: 'center'
  },

  logo: {
    fontSize: '45px',
    marginBottom: '15px'
  },

  title: {
  color: '#ffffff',
  marginBottom: '12px',
  fontSize: '26px',
  lineHeight: '1.4',
  overflowWrap: 'break-word'
},

  subtitle: {
    color: '#9999b0',
    fontSize: '14px'
  },

  heading: {
    color: '#c4b5fd',
    marginTop: '25px',
    marginBottom: '18px'
  },

  dashboard: {
    padding: '35px',
    background: '#08080d',
    color: '#ffffff',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  },

  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    paddingBottom: '25px',
    borderBottom: '1px solid #292940'
  },

  statsCard: {
    background: '#19192a',
    padding: '20px',
    margin: '25px 0',
    borderRadius: '12px',
    border: '1px solid #33334d',
    width: '200px'
  },

  statNumber: {
    fontSize: '35px',
    color: '#a78bfa',
    margin: '5px 0'
  },

  card: {
    background: '#14141f',
    color: '#ffffff',
    padding: '25px',
    margin: '22px 0',
    borderRadius: '14px',
    border: '1px solid #292940',
    boxShadow: '0 5px 20px rgba(0,0,0,0.3)'
  },

  input: {
    display: 'block',
    boxSizing: 'border-box',
    width: '100%',
    padding: '14px',
    margin: '14px 0',
    background: '#202031',
    color: '#ffffff',
    border: '1px solid #3a3a55',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '14px'
  },

  button: {
    padding: '13px 22px',
    background: '#7c3aed',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    width: '100%',
    marginTop: '10px'
  },

  logout: {
    padding: '11px 22px',
    background: '#991b1b',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },

  link: {
    marginTop: '20px',
    border: 'none',
    background: 'none',
    color: '#a78bfa',
    cursor: 'pointer',
    fontSize: '14px'
  },

  message: {
    color: '#a78bfa',
    margin: '15px 0'
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    color: '#ffffff',
    minWidth: '600px'
  },

  th: {
    padding: '15px',
    color: '#a78bfa',
    background: '#202031',
    borderBottom: '1px solid #393952'
  },

  td: {
    padding: '15px',
    borderBottom: '1px solid #292940',
    color: '#e5e5f0'
  },

  editButton: {
    padding: '8px 13px',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },

  deleteButton: {
    padding: '8px 13px',
    background: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },

  empty: {
    padding: '25px',
    textAlign: 'center',
    color: '#9999b0'
  }
};

export default App;