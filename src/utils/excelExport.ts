import * as XLSX from 'xlsx';
import { Driver, Hub } from '../types';

export function exportDriversToExcel(drivers: Driver[], fileName = 'shishu-mandir-drivers.xlsx') {
  const rows = drivers.map((d) => ({
    'Driver ID': d.id,
    'Full Name': d.fullName,
    'Phone Number': d.phone,
    Email: d.email,
    'Assigned Hub': d.assignedHubName,
    'Auto Reg. No.': d.autoRegistrationNumber,
    'Driving Licence': d.licenceNumber,
    'Licence Expiry': d.licenceExpiry,
    'Experience (Yrs)': d.yearsOfExperience,
    'Driver Status': d.status,
    'Verification Status': d.verificationStatus,
    'Joined Date': d.joinedDate,
    'Total Rides': d.totalRides,
    Rating: d.rating,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Drivers');
  XLSX.writeFile(workbook, fileName);
}

export function exportHubWiseReportToExcel(
  hubs: Hub[],
  drivers: Driver[],
  fileName = 'shishu-mandir-hub-report.xlsx'
) {
  const rows = hubs.map((hub) => {
    const hubDrivers = drivers.filter((d) => d.assignedHubId === hub.id);
    const activeCount = hubDrivers.filter((d) => d.status === 'Active').length;
    const absentCount = hubDrivers.filter((d) => d.status === 'Absent').length;
    const verifiedCount = hubDrivers.filter((d) => d.verificationStatus === 'Verified').length;

    return {
      'Hub ID': hub.id,
      'Hub Name': hub.name,
      Location: hub.location,
      City: hub.city,
      Coordinator: hub.coordinatorName,
      'Contact Phone': hub.contactPhone,
      'Hub Status': hub.status,
      Capacity: hub.capacity,
      'Total Assigned Drivers': hubDrivers.length,
      'Active Drivers': activeCount,
      'Absent Drivers': absentCount,
      'Verified Drivers': verifiedCount,
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Hub Summary');
  XLSX.writeFile(workbook, fileName);
}
