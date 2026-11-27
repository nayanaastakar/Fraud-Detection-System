# Graph-Based Network Anomaly & Fraud Detection System

An interactive, visual data structures and algorithms (DSA) demonstration platform for detecting financial transaction anomalies and fraud rings using graph theory and network flow analysis.

---

## 📸 Screenshots

### 1. Interactive Transaction Network Graph
Interactive circular network visualization powered by Cytoscape.js showing transaction paths, node risk classifications, and real-time algorithm execution.

![Network Graph Overview](docs/screenshots/fraud_network_overview.png)

### 2. Algorithm Execution & Anomaly Detection
Deep dive into graph analytics including Kosaraju's Algorithm (SCC Detection), Breadth-First Search (BFS) reachability, and live Adjacency List inspection.

![Fraud Detection Analysis](docs/screenshots/fraud_detection_analysis.png)

---

## 🚀 Key Features

- **Interactive Network Visualization**: Real-time rendering of accounts and high-value transactions with zooming, panning, and dynamic node inspection.
- **Risk Assessment & Color Coding**:
  - 🟢 **Normal Account**: Low risk or standard transaction patterns.
  - 🟡 **Medium Risk**: Accounts involved in elevated transfer activities.
  - 🔴 **High Risk**: Anomaly flag or cyclic money laundering indicator.
  - 🔵 **Highlighted / Active**: Selected node during path analysis.
- **Data Structures & Algorithms in Action**:
  - **Kosaraju's Algorithm**: Detects Strongly Connected Components (SCC) to identify cyclic money laundering loops.
  - **Breadth-First Search (BFS)**: Explores transaction traversal paths and multi-hop account connections.
  - **Adjacency List Representation**: Live tabular view of graph edge relationships.
- **Custom Transaction Input**: Add or remove custom source/target accounts and transaction amounts dynamically.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS / Custom Dark Theme
- **Graph Engine**: Cytoscape.js
- **Icons**: Lucide React

---

## 💻 Getting Started

### Prerequisites
- Node.js (v16+ or newer)
- npm

### Installation & Run

1. Clone the repository:
   `ash
   git clone https://github.com/nayanaastakar/Fraud-Detection-System.git
   cd Fraud-Detection-System
   `

2. Install dependencies:
   `ash
   npm install --legacy-peer-deps
   `

3. Launch development server:
   `ash
   npm start
   `
   Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

4. Build for production:
   `ash
   npm run build
   `
