 let isWatering = false;
        let isSeeding = false;
        let isRecording = false;
        let currentSpeed = 50;
        let joystickActive = false;

        // Tab switching functionality
        function showTab(tabId) {
            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Remove active class from all tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected tab and mark button as active
            document.getElementById(tabId).classList.add('active');
            event.target.classList.add('active');
            
            // Initialize tab-specific content
            initializeTab(tabId);
        }

        // Initialize tab-specific content
        function initializeTab(tabId) {
            switch(tabId) {
                case 'dashboard':
                    updateDashboardMetrics();
                    break;
                case 'monitoring':
                    updateSensorReadings();
                    break;
                case 'analytics':
                    updateAnalytics();
                    break;
            }
        }

        // Robot Movement Controls
        function moveRobot(direction) {
            console.log(`Moving robot ${direction} at ${currentSpeed}% speed`);
            // Simulate robot movement
            showNotification(`Robot moving ${direction}`, 'info');
            
            // Add visual feedback
            const buttons = document.querySelectorAll('.dir-btn');
            buttons.forEach(btn => {
                if (btn.textContent.includes(getDirectionSymbol(direction))) {
                    btn.style.background = '#667eea';
                }
            });
        }

        function stopRobot() {
            console.log('Robot stopped');
            // Reset button styles
            document.querySelectorAll('.dir-btn').forEach(btn => {
                btn.style.background = '#334155';
            });
        }

        function getDirectionSymbol(direction) {
            const symbols = {
                'forward': '↑',
                'backward': '↓',
                'left': '←',
                'right': '→'
            };
            return symbols[direction];
        }

        function updateSpeed(value) {
            currentSpeed = value;
            document.getElementById('speedValue').textContent = value + '%';
        }

        function emergencyStop() {
            console.log('EMERGENCY STOP ACTIVATED');
            showNotification('🚨 EMERGENCY STOP ACTIVATED - All operations halted', 'danger');
            
            // Stop all operations
            isWatering = false;
            isSeeding = false;
            
            // Update UI
            updateOperationButtons();
            
            // Visual feedback
            const stopBtn = document.querySelector('.emergency-stop');
            stopBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                stopBtn.style.transform = 'scale(1)';
            }, 200);
        }

        // Joystick functionality
        function initializeJoystick() {
            const joystick = document.getElementById('joystick');
            const knob = document.getElementById('joystick-knob');
            
            if (!joystick || !knob) return;
            
            let isDragging = false;
            const joystickRect = joystick.getBoundingClientRect();
            const centerX = joystick.offsetWidth / 2;
            const centerY = joystick.offsetHeight / 2;
            const maxRadius = centerX - 30;

            joystick.addEventListener('mousedown', startDrag);
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', stopDrag);

            function startDrag(e) {
                isDragging = true;
                joystickActive = true;
            }

            function drag(e) {
                if (!isDragging) return;
                
                const rect = joystick.getBoundingClientRect();
                const x = e.clientX - rect.left - centerX;
                const y = e.clientY - rect.top - centerY;
                
                const distance = Math.sqrt(x * x + y * y);
                const angle = Math.atan2(y, x);
                
                let finalX = x;
                let finalY = y;
                
                if (distance > maxRadius) {
                    finalX = Math.cos(angle) * maxRadius;
                    finalY = Math.sin(angle) * maxRadius;
                }
                
                knob.style.transform = `translate(${finalX}px, ${finalY}px)`;
                
                // Calculate direction and speed
                const speed = Math.min(distance / maxRadius, 1);
                const direction = getJoystickDirection(angle);
                
                if (speed > 0.1) {
                    console.log(`Joystick: ${direction} at ${(speed * 100).toFixed(0)}% speed`);
                }
            }

            function stopDrag() {
                isDragging = false;
                joystickActive = false;
                knob.style.transform = 'translate(0px, 0px)';
            }

            function getJoystickDirection(angle) {
                const degrees = angle * 180 / Math.PI;
                if (degrees >= -45 && degrees < 45) return 'right';
                if (degrees >= 45 && degrees < 135) return 'down';
                if (degrees >= 135 || degrees < -135) return 'left';
                return 'up';
            }
        }

        // Farming Operations
        function toggleWatering() {
            isWatering = !isWatering;
            const btn = document.getElementById('waterBtn');
            
            if (isWatering) {
                btn.textContent = '⏹️ Stop Watering';
                btn.className = 'btn btn-danger';
                showNotification('💧 Watering system activated', 'success');
            } else {
                btn.textContent = '💧 Start Watering';
                btn.className = 'btn btn-primary';
                showNotification('💧 Watering system stopped', 'info');
            }
        }

        function pauseWatering() {
            if (isWatering) {
                showNotification('⏸️ Watering paused', 'warning');
            }
        }

        function toggleSeeding() {
            isSeeding = !isSeeding;
            const btn = document.getElementById('seedBtn');
            
            if (isSeeding) {
                btn.textContent = '⏹️ Stop Seeding';
                btn.className = 'btn btn-danger';
                showNotification('🌱 Seeding operation started', 'success');
            } else {
                btn.textContent = '🌱 Start Seeding';
                btn.className = 'btn btn-success';
                showNotification('🌱 Seeding operation stopped', 'info');
            }
        }

        function pauseSeeding() {
            if (isSeeding) {
                showNotification('⏸️ Seeding paused', 'warning');
            }
        }

        function updateFlowRate(value) {
            document.getElementById('flowRate').textContent = value + 'L/min';
        }

        function updateDuration(value) {
            document.getElementById('waterDuration').textContent = value + ' min';
        }

        function updateDensity(value) {
            document.getElementById('seedDensity').textContent = value + ' seeds/m²';
        }

        // Camera Controls
        function updateZoom(value) {
            document.getElementById('zoomLevel').textContent = value + 'x';
        }

        function updateBrightness(value) {
            document.getElementById('brightness').textContent = value + '%';
        }

        function updateContrast(value) {
            document.getElementById('contrast').textContent = value + '%';
        }

        function takePhoto() {
            showNotification('📸 Photo captured and saved', 'success');
        }

        function startRecording() {
            isRecording = !isRecording;
            if (isRecording) {
                showNotification('📹 Video recording started', 'success');
            } else {
                showNotification('📹 Video recording stopped', 'info');
            }
        }

        function returnToBase() {
            showNotification('🏠 Robot returning to base station', 'info');
        }

        function startPatrol() {
            showNotification('🚶 Autonomous patrol mode activated', 'success');
        }

        // Task Management
        function createTask(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const taskType = document.getElementById('taskType').value;
            const taskZone = document.getElementById('taskZone').value;
            
            showNotification(`✅ Task created: ${taskType} for ${taskZone}`, 'success');
            event.target.reset();
        }

        // Data Export
        function exportData(format) {
            showNotification(`📊 Exporting data as ${format.toUpperCase()}...`, 'info');
            setTimeout(() => {
                showNotification(`✅ Data exported successfully as ${format.toUpperCase()}`, 'success');
            }, 2000);
        }

        function generateReport() {
            showNotification('📄 Generating comprehensive report...', 'info');
            setTimeout(() => {
                showNotification('✅ Report generated and ready for download', 'success');
            }, 3000);
        }

        // Modal functionality
        function showModal(modalId) {
            document.getElementById(modalId).classList.add('active');
        }

        function hideModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        function addUser(event) {
            event.preventDefault();
            showNotification('👤 New user added successfully', 'success');
            hideModal('addUserModal');
            event.target.reset();
        }

        // AI Insights
        function viewDetectionDetails() {
            showNotification('🔍 Opening detailed disease analysis...', 'info');
        }

        // Notification system
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `alert alert-${type}`;
            notification.style.position = 'fixed';
            notification.style.top = '100px';
            notification.style.right = '20px';
            notification.style.zIndex = '1000';
            notification.style.minWidth = '300px';
            notification.style.animation = 'slideIn 0.3s ease';
            notification.innerHTML = `
                <strong>${message}</strong>
                <button onclick="this.parentElement.remove()" style="float: right; background: none; border: none; font-size: 1.2rem; cursor: pointer;">&times;</button>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 5000);
        }

        // Update dashboard metrics with simulated real-time data
        function updateDashboardMetrics() {
            setInterval(() => {
                // Update battery level
                const batteryElement = document.getElementById('batteryLevel');
                if (batteryElement) {
                    const currentBattery = parseInt(batteryElement.textContent);
                    const newBattery = Math.max(10, currentBattery - Math.random() * 0.5);
                    batteryElement.textContent = Math.round(newBattery) + '%';
                }
                
                // Update sensor readings
                updateSensorReadings();
            }, 10000); // Update every 10 seconds
        }

        function updateSensorReadings() {
            // Simulate sensor data updates
            const sensors = {
                soilMoisture: Math.round(65 + Math.random() * 10),
                soilPH: (6.5 + Math.random() * 0.6).toFixed(1),
                temperature: Math.round(26 + Math.random() * 6),
                humidity: Math.round(70 + Math.random() * 10),
                lightIntensity: Math.round(40000 + Math.random() * 15000)
            };
            
            Object.keys(sensors).forEach(sensor => {
                const element = document.getElementById(sensor);
                if (element) {
                    element.textContent = sensors[sensor] + (sensor === 'soilPH' ? '' : 
                        sensor === 'temperature' ? '°C' :
                        sensor === 'lightIntensity' ? '' : '%');
                }
            });
        }

        function updateAnalytics() {
            // Update analytics data periodically
            console.log('Analytics updated');
        }

        function updateOperationButtons() {
            const waterBtn = document.getElementById('waterBtn');
            const seedBtn = document.getElementById('seedBtn');
            
            if (waterBtn) {
                waterBtn.textContent = isWatering ? '⏹️ Stop Watering' : '💧 Start Watering';
                waterBtn.className = isWatering ? 'btn btn-danger' : 'btn btn-primary';
            }
            
            if (seedBtn) {
                seedBtn.textContent = isSeeding ? '⏹️ Stop Seeding' : '🌱 Start Seeding';
                seedBtn.className = isSeeding ? 'btn btn-danger' : 'btn btn-success';
            }
        }

        // Initialize application
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize joystick
            initializeJoystick();
            
            // Start real-time updates
            updateDashboardMetrics();
            
            // Set current date for task scheduling
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            const dateInput = document.getElementById('taskDateTime');
            if (dateInput) {
                dateInput.value = now.toISOString().slice(0, 16);
            }
            
            // Add CSS animations
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                .metric-value {
                    transition: all 0.3s ease;
                }
                
                .progress-fill {
                    transition: width 0.5s ease;
                }
                
                .btn:active {
                    transform: scale(0.98);
                }
                
                .card:hover .card-icon {
                    transform: scale(1.1);
                    transition: transform 0.2s ease;
                }
            `;
            document.head.appendChild(style);
            
            console.log('🤖 SmartFarm AI Control Center initialized successfully!');
            showNotification('🤖 Welcome to SmartFarm AI Control Center!', 'success');
        });

        // Error handling
        window.addEventListener('error', function(e) {
            console.error('Application error:', e.error);
            showNotification('⚠️ An error occurred. Please check console for details.', 'danger');
        });

        // Connection status simulation
        setInterval(() => {
            const isOnline = Math.random() > 0.05; // 95% uptime simulation
            const statusDot = document.querySelector('.status-dot');
            const statusText = statusDot ? statusDot.parentElement : null;
            
            if (statusText) {
                if (isOnline) {
                    statusDot.className = 'status-dot online';
                    statusText.innerHTML = '<div class="status-dot online"></div>Robot Online';
                } else {
                    statusDot.className = 'status-dot offline';
                    statusText.innerHTML = '<div class="status-dot offline"></div>Robot Offline';
                    showNotification('⚠️ Robot connection lost - Attempting to reconnect...', 'warning');
                }
            }
        }, 30000); // Check every 30 seconds