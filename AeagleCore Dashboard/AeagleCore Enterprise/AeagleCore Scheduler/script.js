document.addEventListener('DOMContentLoaded', function() {
            let currentRole = 'patient'; // Default active panel scope state
            let calendarInstance = null;
            let targetTimeSlot = null;
            let currentSelectedEvent = null;

            // Seed Mock Scheduler Database Array
            let appointmentData = [
                {
                    id: '1',
                    title: 'John Doe - Routine Checkup',
                    start: new Date(new Date().setHours(9, 0, 0, 0)).toISOString(),
                    end: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
                    extendedProps: { patient: 'John Doe', reason: 'Annual physical examination checkup.', status: 'confirmed' },
                    backgroundColor: '#10b981', // emerald-500
                    borderColor: '#10b981'
                },
                {
                    id: '2',
                    title: 'Jane Smith - Dental Pain',
                    start: new Date(new Date().setHours(11, 0, 0, 0)).toISOString(),
                    end: new Date(new Date().setHours(11, 30, 0, 0)).toISOString(),
                    extendedProps: { patient: 'Jane Smith', reason: 'Severe wisdom tooth pain ache.', status: 'pending' },
                    backgroundColor: '#f59e0b', // amber-500
                    borderColor: '#f59e0b'
                }
            ];

            // Initialize FullCalendar Layout View Elements
            const calendarEl = document.getElementById('calendar');
            calendarInstance = new FullCalendar.Calendar(calendarEl, {
                initialView: 'timeGridWeek',
                slotMinTime: '08:00:00',
                slotMaxTime: '18:00:00',
                allDaySlot: false,
                headerToolbar: {
                    left: 'prev,next today',
                    center: 'title',
                    right: 'timeGridWeek,timeGridDay'
                },
                events: appointmentData,
                selectable: true,
                
                // Action Intercept: Date Slot Selected
                select: function(info) {
                    if (currentRole !== 'patient') {
                        calendarInstance.unselect();
                        return;
                    }
                    targetTimeSlot = info;
                    
                    // Format read-only target text inside modal inputs
                    document.getElementById('appointmentDate').value = info.start.toLocaleDateString();
                    document.getElementById('appointmentTime').value = info.start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                    
                    // Display Patient Booking Interface Modal
                    const modal = document.getElementById('bookingModal');
                    modal.classList.remove('hidden');
                    setTimeout(() => modal.classList.add('modal-active'), 10);
                },

                // Action Intercept: Scheduled Event Block Clicked
                eventClick: function(info) {
                    currentSelectedEvent = info.event;
                    const props = currentSelectedEvent.extendedProps;
                    
                    document.getElementById('detailPatient').innerText = props.patient;
                    document.getElementById('detailReason').innerText = props.reason;
                    document.getElementById('detailTime').innerText = currentSelectedEvent.start.toLocaleString([], {weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit'});
                    
                    const statusTag = document.getElementById('detailStatus');
                    statusTag.innerText = props.status.toUpperCase();
                    if(props.status === 'confirmed') {
                        statusTag.className = "px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800";
                        document.getElementById('doctorActions').classList.add('hidden');
                    } else {
                        statusTag.className = "px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800";
                        // Display management buttons option if user role matches doctor permissions context
                        if(currentRole === 'doctor') {
                            document.getElementById('doctorActions').classList.remove('hidden');
                        } else {
                            document.getElementById('doctorActions').classList.add('hidden');
                        }
                    }

                    document.getElementById('detailsModal').classList.remove('hidden');
                }
            });
            calendarInstance.render();

            // Client-Side View Switcher Toggles
            const btnPatient = document.getElementById('viewPatient');
            const btnDoctor = document.getElementById('viewDoctor');
            const roleTitle = document.getElementById('roleTitle');
            const roleDesc = document.getElementById('roleDesc');

            btnPatient.addEventListener('click', () => {
                currentRole = 'patient';
                btnPatient.className = "px-4 py-1.5 rounded-md text-sm font-medium transition-all bg-white text-blue-900 shadow-sm";
                btnDoctor.className = "px-4 py-1.5 rounded-md text-sm font-medium transition-all text-gray-600 hover:text-gray-900";
                roleTitle.innerText = "Patient Dashboard";
                roleDesc.innerText = "Click on an empty time slot in the calendar to request an appointment with Dr. Smith.";
            });

            btnDoctor.addEventListener('click', () => {
                currentRole = 'doctor';
                btnDoctor.className = "px-4 py-1.5 rounded-md text-sm font-medium transition-all bg-white text-blue-900 shadow-sm";
                btnPatient.className = "px-4 py-1.5 rounded-md text-sm font-medium transition-all text-gray-600 hover:text-gray-900";
                roleTitle.innerText = "Doctor Dashboard";
                roleDesc.innerText = "Review upcoming schedules, manage time slot allocations, click on Amber pending requests to approve or deny.";
            });

            // Modal Form Actions Submission Pipelines
            document.getElementById('bookingForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('patientName').value;
                const reason = document.getElementById('visitReason').value;

                const newEvent = {
                    id: String(Date.now()),
                    title: `${name} - ${reason.substring(0, 15)}...`,
                    start: targetTimeSlot.startStr,
                    end: targetTimeSlot.endStr,
                    extendedProps: { patient: name, reason: reason, status: 'pending' },
                    backgroundColor: '#f59e0b',
                    borderColor: '#f59e0b'
                };

                calendarInstance.addEvent(newEvent);
                calendarInstance.unselect();
                closeBookingModal();
                this.reset();
            });

            // Doctor Approval Actions Pipelines
            document.getElementById('approveBtn').addEventListener('click', () => {
                if (currentSelectedEvent) {
                    currentSelectedEvent.setProp('backgroundColor', '#10b981');
                    currentSelectedEvent.setProp('borderColor', '#10b981');
                    currentSelectedEvent.setExtendedProp('status', 'confirmed');
                    document.getElementById('detailsModal').classList.add('hidden');
                }
            });

            document.getElementById('rejectBtn').addEventListener('click', () => {
                if (currentSelectedEvent) {
                    currentSelectedEvent.remove();
                    document.getElementById('detailsModal').classList.add('hidden');
                }
            });

            // Modal Close Utilities
            function closeBookingModal() {
                const modal = document.getElementById('bookingModal');
                modal.classList.remove('modal-active');
                setTimeout(() => modal.classList.add('hidden'), 200);
            }

            document.getElementById('closeModal').addEventListener('click', closeBookingModal);
            document.getElementById('closeDetailsModal').addEventListener('click', () => {
                document.getElementById('detailsModal').classList.add('hidden');
            });
        });