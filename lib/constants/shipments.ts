
export const shipments = [
  {
    id: "PK1234567890",
    sender: "Emeka Okafor",
    destination: "Lekki Lagos",
    driver: "Musa Bello",
    status: "In Transit",
    date: "March 16, 2026",
    action: "View",
  },
  {
    id: "PK1234567866",
    sender: "Chioma Nwoye",
    destination: "Itetia, Lagos",
    driver: "",
    status: "Pending",
    date: "March 10, 2026",
    action: "Assign",
  },
  {
    id: "PK1234567872",
    sender: "Tunde Balogun",
    destination: "Yaba, Lagos",
    driver: "John Okoke",
    status: "Delivered",
    date: "March 15, 2026",
    action: "View",
  },
  {
    id: "PK1234567860",
    sender: "Aisha Bello",
    destination: "Surulere, Lagos",
    driver: "",
    status: "Failed",
    date: "March 15, 2026",
    action: "Reassign",
  },
]
export const statusStyles: Record<string, string> = {
  "In Transit": "bg-blue-600 text-white",
  "Pending": "bg-blue-900 text-white",
  "Delivered": "bg-blue-500 text-white",
  "Failed": "bg-red-500 text-white",
}

export const actionStyles: Record<string, string> = {
  "View": "text-blue-400 cursor-pointer hover:underline",
  "Assign": "text-accent-color cursor-pointer hover:underline",
  "Reassign": "text-accent-color cursor-pointer hover:underline",
}
