interface Appointment {
    id: number;
    patientName: string;
    doctor: string;
    dateTime: Date;
}

class AppointmentManager {
    private appointments: Appointment[] = [];
    private nextId: number = 1;

    // --- 1. Programar Citas (CREATE) ---
    public scheduleAppointment(patientName: string, doctor: string, dateString: string, timeString: string): string {
       const dateTime = new Date(`${dateString}T${timeString}:00`);
      
        if (isNaN(dateTime.getTime())) {
            return " Error: La fecha u hora proporcionada no es válida. Use AAAA-MM-DD y HH:MM.";
        }

        const newAppointment: Appointment = {
            id: this.nextId++,
            patientName,
            doctor,
            dateTime
        };

        this.appointments.push(newAppointment);
        return ` Éxito: Cita programada para ${patientName} con el Dr. ${doctor} el ${dateTime.toLocaleString()}. ID: ${newAppointment.id}`;
    }

    public viewScheduledAppointments(): void {
        if (this.appointments.length === 0) {
            console.log("\n No hay citas programadas actualmente.");
            return;
        }

        const sortedAppointments = [...this.appointments].sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

        console.log("\n====================================");
        console.log("   LISTA DE CITAS PROGRAMADAS");
        console.log("====================================");

        sortedAppointments.forEach(cita => {
            console.log(
                `ID: ${cita.id} | Paciente: ${cita.patientName} | Dr(a): ${cita.doctor} | Fecha y Hora: ${cita.dateTime.toLocaleString('es-ES')}`
            );
        });
        console.log("====================================");
    }
    public cancelAppointment(id: number): string {
        const initialLength = this.appointments.length;
        
        this.appointments = this.appointments.filter(cita => cita.id !== id);

        if (this.appointments.length < initialLength) {
            return ` Éxito: Cita con ID ${id} cancelada correctamente.`;
        } else {
            return ` Error: No se encontró ninguna cita con el ID ${id}.`;
        }
    }
}

const manager = new AppointmentManager();

function runSystemSimulation() {
    console.log("--- INICIANDO SISTEMA DE GESTIÓN DE CITAS ---");

    console.log("\n--- Programando Citas ---");
    console.log(manager.scheduleAppointment("María López", "Dr. Fernández", "2025-11-20", "10:30")); // ID 1
    console.log(manager.scheduleAppointment("Pedro Gómez", "Dra. Elena", "2025-11-21", "08:00")); // ID 2
    
    console.log(manager.scheduleAppointment("Ana Pérez", "Dr. Fernández", "2025-11-20", "09:00")); // ID 3

    manager.viewScheduledAppointments();

    console.log("\n--- Cancelando Cita ---");
    
    console.log(manager.cancelAppointment(1)); 
  
    console.log(manager.cancelAppointment(99)); 

    manager.viewScheduledAppointments();
    
    console.log("\n--- FIN DEL SISTEMA ---");
}

runSystemSimulation();