  // Mock data structure representing an EHR integration stream
        const initialQueueData = [
            { time: "09:00 AM", name: "Eleanor Vance", reason: "Post-Op Checkup", status: "completed" },
            { time: "09:45 AM", name: "James Sunderland", reason: "Chronic Hypertension", status: "in-progress" },
            { time: "10:30 AM", name: "Sarah Connor", reason: "Arrhythmia Follow-up", status: "waiting" },
            { time: "11:15 AM", name: "Bruce Banner", reason: "Lab Review (Endocrine)", status: "waiting" }
        ];

        // Component Initialization
        document.addEventListener('DOMContentLoaded', () => {
            // Render Lucide Icons
            lucide.createIcons();
            
            // Set dynamic Date header
            const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
            document.getElementById('currentDate').innerText = new Date().toLocaleDateString('en-US', dateOptions);

            renderQueue(initialQueueData);
            setupSearch();
        });

        // Queue table builder
        function renderQueue(data) {
            const tableBody = document.getElementById('queueTableBody');
            tableBody.innerHTML = '';

            if (data.length === 0) {
                tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted); padding: 20px;">No patients match search parameters.</td></tr>`;
                return;
            }

            data.forEach(patient => {
                const row = document.createElement('tr');
                
                let statusClass = patient.status;
                let displayStatus = patient.status.replace('-', ' ');

                row.innerHTML = `
                    <td style="font-weight: 500;">${patient.time}</td>
                    <td style="font-weight: 600;">${patient.name}</td>
                    <td style="color: var(--text-muted);">${patient.reason}</td>
                    <td><span class="status-pill ${statusClass}">${displayStatus}</span></td>
                    <td><button class="btn-action" onclick="openEHR('${patient.name}')">Open Chart</button></td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Live filtering logic
        function setupSearch() {
            const searchInput = document.getElementById('patientSearch');
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                const filteredData = initialQueueData.filter(patient => 
                    patient.name.toLowerCase().includes(query) || 
                    patient.reason.toLowerCase().includes(query)
                );
                renderQueue(filteredData);
            });
        }

        // Mock action workflow triggers
        function openEHR(patientName) {
            alert(`Routing application ecosystem securely to Encrypted Electronic Health Record (EHR) workspace for: ${patientName}`);
        }
