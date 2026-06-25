import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Plus, Trash2, Download, Upload, AlertCircle, CheckCircle2, Clock, TrendingUp } from 'lucide-react';

export default function ContentOpsSystem() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contentItems, setContentItems] = useState([]);
  const [projects, setProjects] = useState([]);
  const [customData, setCustomData] = useState([]);
  const [newContent, setNewContent] = useState({ title: '', status: 'Planning', dueDate: '', assignee: '', region: 'Egypt' });
  const [newProject, setNewProject] = useState({ name: '', priority: 'Medium', progress: 0, owner: '' });
  const [newDataEntry, setNewDataEntry] = useState({ type: '', value: '', date: new Date().toISOString().split('T')[0] });

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('shahidOpsData');
    if (saved) {
      const data = JSON.parse(saved);
      setContentItems(data.content || []);
      setProjects(data.projects || []);
      setCustomData(data.customData || []);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shahidOpsData', JSON.stringify({ contentItems, projects, customData }));
  }, [contentItems, projects, customData]);

  // Content Operations Functions
  const addContent = () => {
    if (newContent.title && newContent.dueDate) {
      setContentItems([...contentItems, { ...newContent, id: Date.now(), createdAt: new Date().toLocaleDateString('en-EG') }]);
      setNewContent({ title: '', status: 'Planning', dueDate: '', assignee: '', region: 'Egypt' });
    }
  };

  const deleteContent = (id) => {
    setContentItems(contentItems.filter(item => item.id !== id));
  };

  // Project Tracker Functions
  const addProject = () => {
    if (newProject.name) {
      setProjects([...projects, { ...newProject, id: Date.now() }]);
      setNewProject({ name: '', priority: 'Medium', progress: 0, owner: '' });
    }
  };

  const updateProjectProgress = (id, progress) => {
    setProjects(projects.map(p => p.id === id ? { ...p, progress: Math.min(100, progress) } : p));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  // Custom Data Collection
  const addDataEntry = () => {
    if (newDataEntry.type && newDataEntry.value) {
      setCustomData([...customData, { ...newDataEntry, id: Date.now() }]);
      setNewDataEntry({ type: '', value: '', date: new Date().toISOString().split('T')[0] });
    }
  };

  const deleteDataEntry = (id) => {
    setCustomData(customData.filter(item => item.id !== id));
  };

  // Analytics Data
  const contentByStatus = {
    'Planning': contentItems.filter(c => c.status === 'Planning').length,
    'In Progress': contentItems.filter(c => c.status === 'In Progress').length,
    'Published': contentItems.filter(c => c.status === 'Published').length,
  };

  const contentByRegion = [
    { name: 'Egypt', value: contentItems.filter(c => c.region === 'Egypt').length },
    { name: 'Saudi', value: contentItems.filter(c => c.region === 'Saudi').length },
    { name: 'UAE', value: contentItems.filter(c => c.region === 'UAE').length },
    { name: 'Other', value: contentItems.filter(c => c.region === 'Other').length },
  ];

  const projectProgress = projects.map(p => ({ name: p.name.substring(0, 15), progress: p.progress }));

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];

  // Export Data Function
  const exportData = () => {
    const dataToExport = { contentItems, projects, customData, exportedAt: new Date().toLocaleString('en-EG') };
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shahid-ops-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  // Import Data Function
  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          setContentItems(data.contentItems || []);
          setProjects(data.projects || []);
          setCustomData(data.customData || []);
          alert('Data imported successfully!');
        } catch {
          alert('Error importing file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Shahid Content Ops</h1>
              <p className="text-emerald-100">Egypt Team Operations Hub</p>
            </div>
            <div className="flex gap-3">
              <button onClick={exportData} className="bg-white text-emerald-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-emerald-50">
                <Download size={18} /> Export
              </button>
              <label className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 cursor-pointer">
                <Upload size={18} /> Import
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-700 border-b border-slate-600 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 flex gap-8">
          {['dashboard', 'content', 'projects', 'data', 'analytics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-2 font-semibold border-b-2 transition ${
                activeTab === tab
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-blue-100 text-sm font-semibold">Total Content</p>
                    <p className="text-4xl font-bold mt-2">{contentItems.length}</p>
                  </div>
                  <TrendingUp size={24} className="text-blue-300" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-6 text-white shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-purple-100 text-sm font-semibold">Active Projects</p>
                    <p className="text-4xl font-bold mt-2">{projects.length}</p>
                  </div>
                  <Clock size={24} className="text-purple-300" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg p-6 text-white shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-emerald-100 text-sm font-semibold">Published</p>
                    <p className="text-4xl font-bold mt-2">{contentByStatus['Published']}</p>
                  </div>
                  <CheckCircle2 size={24} className="text-emerald-300" />
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-lg p-6 text-white shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-orange-100 text-sm font-semibold">In Progress</p>
                    <p className="text-4xl font-bold mt-2">{contentByStatus['In Progress']}</p>
                  </div>
                  <AlertCircle size={24} className="text-orange-300" />
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
                <h3 className="text-white font-semibold text-lg mb-4">Content by Region</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={contentByRegion} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={2} dataKey="value">
                      {contentByRegion.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
                <h3 className="text-white font-semibold text-lg mb-4">Project Progress</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={projectProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip />
                    <Bar dataKey="progress" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Content Operations Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
              <h2 className="text-white text-xl font-bold mb-4">Add New Content</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <input
                  type="text"
                  placeholder="Content Title"
                  value={newContent.title}
                  onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={newContent.status}
                  onChange={(e) => setNewContent({ ...newContent, status: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>Published</option>
                </select>
                <input
                  type="date"
                  value={newContent.dueDate}
                  onChange={(e) => setNewContent({ ...newContent, dueDate: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Assignee"
                  value={newContent.assignee}
                  onChange={(e) => setNewContent({ ...newContent, assignee: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={newContent.region}
                  onChange={(e) => setNewContent({ ...newContent, region: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option>Egypt</option>
                  <option>Saudi</option>
                  <option>UAE</option>
                  <option>Other</option>
                </select>
                <button
                  onClick={addContent}
                  className="lg:col-span-1 md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Plus size={18} /> Add
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {contentItems.length === 0 ? (
                <div className="bg-slate-700 rounded-lg p-8 text-center text-slate-400">
                  <p>No content items yet. Add your first content above.</p>
                </div>
              ) : (
                contentItems.map(item => (
                  <div key={item.id} className="bg-slate-700 rounded-lg p-4 flex justify-between items-start hover:bg-slate-650 transition">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-slate-400">
                        <span className={`px-3 py-1 rounded-full text-white font-semibold ${
                          item.status === 'Planning' ? 'bg-blue-600' :
                          item.status === 'In Progress' ? 'bg-orange-600' : 'bg-emerald-600'
                        }`}>{item.status}</span>
                        <span>📍 {item.region}</span>
                        <span>👤 {item.assignee || 'Unassigned'}</span>
                        <span>📅 {item.dueDate}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteContent(item.id)}
                      className="text-red-400 hover:text-red-300 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
              <h2 className="text-white text-xl font-bold mb-4">Add New Project</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Project Name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={newProject.priority}
                  onChange={(e) => setNewProject({ ...newProject, priority: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
                <input
                  type="text"
                  placeholder="Owner"
                  value={newProject.owner}
                  onChange={(e) => setNewProject({ ...newProject, owner: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={addProject}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Plus size={18} /> Add Project
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {projects.length === 0 ? (
                <div className="bg-slate-700 rounded-lg p-8 text-center text-slate-400">
                  <p>No projects yet. Create your first project above.</p>
                </div>
              ) : (
                projects.map(project => (
                  <div key={project.id} className="bg-slate-700 rounded-lg p-4 hover:bg-slate-650 transition">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-white font-semibold text-lg">{project.name}</h3>
                        <div className="flex gap-3 mt-2 text-sm text-slate-400">
                          <span className={`px-2 py-1 rounded text-white font-semibold ${
                            project.priority === 'Low' ? 'bg-blue-600' :
                            project.priority === 'Medium' ? 'bg-yellow-600' :
                            project.priority === 'High' ? 'bg-orange-600' : 'bg-red-600'
                          }`}>{project.priority} Priority</span>
                          <span>👤 {project.owner || 'Unassigned'}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="text-red-400 hover:text-red-300 transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300 text-sm font-semibold">Progress</span>
                        <span className="text-emerald-400 font-bold">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={project.progress}
                        onChange={(e) => updateProjectProgress(project.id, parseInt(e.target.value))}
                        className="w-full mt-3 cursor-pointer"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Custom Data Collection Tab */}
        {activeTab === 'data' && (
          <div className="space-y-6">
            <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
              <h2 className="text-white text-xl font-bold mb-4">Collect Custom Data</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Data Type (e.g., Views, Engagement)"
                  value={newDataEntry.type}
                  onChange={(e) => setNewDataEntry({ ...newDataEntry, type: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Value"
                  value={newDataEntry.value}
                  onChange={(e) => setNewDataEntry({ ...newDataEntry, value: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="date"
                  value={newDataEntry.date}
                  onChange={(e) => setNewDataEntry({ ...newDataEntry, date: e.target.value })}
                  className="bg-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={addDataEntry}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Plus size={18} /> Record
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {customData.length === 0 ? (
                <div className="bg-slate-700 rounded-lg p-8 text-center text-slate-400">
                  <p>No data entries yet. Start collecting data above.</p>
                </div>
              ) : (
                customData.map(entry => (
                  <div key={entry.id} className="bg-slate-700 rounded-lg p-4 flex justify-between items-center hover:bg-slate-650 transition">
                    <div>
                      <h3 className="text-white font-semibold">{entry.type}</h3>
                      <p className="text-slate-400 text-sm mt-1">Value: <span className="text-emerald-400 font-bold">{entry.value}</span> • Date: {entry.date}</p>
                    </div>
                    <button
                      onClick={() => deleteDataEntry(entry.id)}
                      className="text-red-400 hover:text-red-300 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
                <h3 className="text-white font-semibold text-lg mb-4">Content Status Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { status: 'Planning', count: contentByStatus['Planning'] },
                    { status: 'In Progress', count: contentByStatus['In Progress'] },
                    { status: 'Published', count: contentByStatus['Published'] },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                    <XAxis dataKey="status" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip />
                    <Bar dataKey="count" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
                <h3 className="text-white font-semibold text-lg mb-4">Regional Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={contentByRegion} cx="50%" cy="50%" outerRadius={100} paddingAngle={2} dataKey="value">
                      {contentByRegion.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-700 rounded-lg p-6 shadow-lg">
              <h3 className="text-white font-semibold text-lg mb-4">Key Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-600 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Total Items</p>
                  <p className="text-white text-2xl font-bold mt-1">{contentItems.length + projects.length}</p>
                </div>
                <div className="bg-slate-600 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Completion Rate</p>
                  <p className="text-white text-2xl font-bold mt-1">
                    {contentItems.length > 0 ? Math.round((contentByStatus['Published'] / contentItems.length) * 100) : 0}%
                  </p>
                </div>
                <div className="bg-slate-600 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Avg Project Progress</p>
                  <p className="text-white text-2xl font-bold mt-1">
                    {projects.length > 0 ? Math.round(projects.reduce((a, p) => a + p.progress, 0) / projects.length) : 0}%
                  </p>
                </div>
                <div className="bg-slate-600 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Data Points Collected</p>
                  <p className="text-white text-2xl font-bold mt-1">{customData.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-slate-700 border-t border-slate-600 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-slate-400 text-sm">
          <p>Shahid Content Operations System • Egypt Team • Data saved locally to your browser</p>
        </div>
      </div>
    </div>
  );
}