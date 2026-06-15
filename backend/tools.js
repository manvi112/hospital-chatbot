const doctors = [
  { id: 1, firstName: 'Rajesh', lastName: 'Mehta', specialty: 'cardiologist', phone: '9876543210', experience: '10 years', rating: 4.8 },
  { id: 2, firstName: 'Priya', lastName: 'Shah', specialty: 'cardiologist', phone: '9876543211', experience: '7 years', rating: 4.5 },
  { id: 3, firstName: 'Amit', lastName: 'Patel', specialty: 'dermatologist', phone: '9876543212', experience: '5 years', rating: 4.2 },
  { id: 4, firstName: 'Sneha', lastName: 'Desai', specialty: 'dermatologist', phone: '9876543213', experience: '8 years', rating: 4.6 },
  { id: 5, firstName: 'Vikram', lastName: 'Joshi', specialty: 'neurologist', phone: '9876543214', experience: '12 years', rating: 4.9 },
  { id: 6, firstName: 'Neha', lastName: 'Trivedi', specialty: 'neurologist', phone: '9876543215', experience: '6 years', rating: 4.3 },
  { id: 7, firstName: 'Arjun', lastName: 'Verma', specialty: 'orthopedic', phone: '9876543216', experience: '9 years', rating: 4.7 },
  { id: 8, firstName: 'Pooja', lastName: 'Sharma', specialty: 'orthopedic', phone: '9876543217', experience: '4 years', rating: 4.1 },
]

const slots = [
  {
    doctorId: 1,
    slot: [{
      id: 1,
      date: "15-06-2026",
      time: "10:00 - 11:00",
      isBooked: false,
    },
    {
      id: 2,
      date: "15-06-2026",
      time: "11:00 - 12:00",
      isBooked: false,
    },
    {
      id: 3,
      date: "15-06-2026",
      time: "12:00 - 13:00",
      isBooked: false,
    },
    {
      id: 4,
      date: "15-06-2026",
      time: "13:00 - 14:00",
      isBooked: false,
    },
    {
      id: 5,
      date: "15-06-2026",
      time: "14:00 - 15:00",
      isBooked: false,
    },]
  },

  {
    doctorId: 2,
    slot: [{
      id: 1,
      date: "15-06-2026",
      time: "10:00 - 11:00",
      isBooked: false,
    },
    {
      id: 2,
      date: "15-06-2026",
      time: "11:00 - 12:00",
      isBooked: false,
    },
    {
      id: 3,
      date: "15-06-2026",
      time: "12:00 - 13:00",
      isBooked: false,
    },
    {
      id: 4,
      date: "15-06-2026",
      time: "13:00 - 14:00",
      isBooked: false,
    },
    {
      id: 5,
      date: "15-06-2026",
      time: "14:00 - 15:00",
      isBooked: false,
    },]
  },
  {
    doctorId: 3,
    slot: [{
      id: 1,
      date: "15-06-2026",
      time: "10:00 - 11:00",
      isBooked: false,
    },
    {
      id: 2,
      date: "15-06-2026",
      time: "11:00 - 12:00",
      isBooked: false,
    },
    {
      id: 3,
      date: "15-06-2026",
      time: "12:00 - 13:00",
      isBooked: false,
    },
    {
      id: 4,
      date: "15-06-2026",
      time: "13:00 - 14:00",
      isBooked: false,
    },
    {
      id: 5,
      date: "15-06-2026",
      time: "14:00 - 15:00",
      isBooked: false,
    },]
  },
  {
    doctorId: 4,
    slot: [{
      id: 1,
      date: "15-06-2026",
      time: "10:00 - 11:00",
      isBooked: false,
    },
    {
      id: 2,
      date: "15-06-2026",
      time: "11:00 - 12:00",
      isBooked: false,
    },
    {
      id: 3,
      date: "15-06-2026",
      time: "12:00 - 13:00",
      isBooked: false,
    },
    {
      id: 4,
      date: "15-06-2026",
      time: "13:00 - 14:00",
      isBooked: false,
    },
    {
      id: 5,
      date: "15-06-2026",
      time: "14:00 - 15:00",
      isBooked: false,
    },]
  },
]

const booking = [

]


const searchDoctors = ({ specialty }) => {
  const docs = doctors.filter(doc =>
    doc.specialty === specialty)
  return docs
}

const getAvailableSlots = ({ doctorId }) => {
  const docs = slots.filter(slot => slot.doctorId === doctorId)

  if (!docs[0])
    return { error: 'Doctor not found' }

  const availableSlot = docs[0].slot.filter(booked => booked.isBooked === false)

  return availableSlot
}


const bookAppointment = ({ doctorId, slotId, patientName }) => {
  const docs = slots.filter(slot => slot.doctorId === doctorId)

  if (!docs[0])
    return { error: 'Doctor not found' }

  const selectedSlot = docs[0].slot.filter(slot => slot.id === slotId)

  console.log('selectedSlot', selectedSlot)
  console.log('args received', doctorId, slotId, patientName)

  if (selectedSlot[0].isBooked) {
    return { error: "Slot is booked" }
  }
  selectedSlot[0].isBooked = true;

  booking.push({ id: booking.length + 1, doctorId, slotId, patientName })

  console.log(booking)

  return { success: true, message: 'Appointment booked successfully', bookingId: booking[booking.length - 1].id }
  console.log(booking)
}

const cancelAppointment = ({ bookingId }) => {
  const index = booking.findIndex(booked => booked.id === bookingId);

  if (index === -1)
    return { error: 'Booking not found' }

  const bookedSlot = slots.filter(slot => slot.doctorId === booking[index].doctorId)
  bookedSlot[0].slot.filter(slot => slot.id === booking[index].slotId)[0].isBooked = false

  booking.splice(index, 1);



  return { success: true, message: 'Appointment cancelled successfully' }
}

const tools = [
  {
    "type": "function",
    "function": {
      "name": "searchDoctors",
      "description": "List the doctors with the given speciality",
      "parameters": {
        "type": "object",
        "properties": {
          "specialty": {
            "type": "string",
            "enum": ["cardiologist", "dermatologist", "neurologist", "orthopedic"],
            "description": "The speciality of the doctor",
          }
        },
        "required": ["specialty"],
      },
    },
  },

  {
    "type": "function",
    "function": {
      "name": "getAvailableSlots",
      "description": "Get all the available slots for the given doctor Id",
      "parameters": {
        "type": "object",
        "properties": {
          "doctorId": {
            "type": "number",
            "description": "The ID of the doctor",
          }
        },
        "required": ["doctorId"],
      },
    },
  },

  {
    "type": "function",
    "function": {
      "name": "bookAppointment",
      "description": "Book appointments for the given doctorId, slotId, patientName",
      "parameters": {
        "type": "object",
        "properties": {
          "doctorId": {
            "type": "number",
            "description": "The ID of the doctor",
          },
          "slotId": {
            "type": "number",
            "description": "The ID of the slot",
          },
          "patientName": {
            "type": "string",
            "description": "The name of the doctor",
          }
        },
        "required": ["doctorId", "slotId", "patientName"],
      },
    },
  },

  {
    "type": "function",
    "function": {
      "name": "cancelAppointment",
      "description": "Cancel appointment for the given bookingId",
      "parameters": {
        "type": "object",
        "properties": {
          "bookingId": {
            "type": "number",
            "description": "The ID of the booking",
          }
        },
        "required": ["bookingId"],
      },
    },
  },
]


export { searchDoctors, getAvailableSlots, bookAppointment, cancelAppointment, tools }