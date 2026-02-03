// Google Apps Script for Google Sheets Integration
// Deploy this as a Web App and copy the URL to script.js CONFIG.SCRIPT_URL

// ===== Configuration =====
const SHEET_NAME = 'Sayfa1'; // Main data sheet
// Column structure:
// A-G: Read-only display columns
// H-N: Editable columns (user can input data)

// Column mapping:
// A: User Permission
// B: User Name
// C: User ID
// D: Title
// E: Content
// F: Timestamp

// ===== Main Functions =====

function doPost(e) {
  try {
    // Log incoming request for debugging
    Logger.log('POST Request received');
    Logger.log('Request body: ' + e.postData.contents);
    
    // Parse JSON data
    const data = JSON.parse(e.postData.contents);
    Logger.log('Parsed data: ' + JSON.stringify(data));
    
    if (data.action === 'add') {
      return addData(data);
    }
    
    if (data.action === 'registerUser') {
      return registerUser(data);
    }
    
    // Return error for invalid action
    return createJsonResponse({
      status: 'error',
      message: 'Invalid action: ' + data.action
    });
    
  } catch (error) {
    Logger.log('ERROR in doPost: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Server error: ' + error.toString()
    });
  }
}

function doGet(e) {
  try {
    // Log incoming request
    Logger.log('GET Request received');
    Logger.log('Parameters: ' + JSON.stringify(e.parameter));
    
    const action = e.parameter.action;
    
    if (action === 'get') {
      const userId = e.parameter.userId;
      Logger.log('Getting data for user: ' + userId);
      return getData(userId);
    }
    
    if (action === 'checkUser') {
      const userId = e.parameter.userId;
      Logger.log('Checking user approval: ' + userId);
      return checkUserApproval(userId);
    }
    
    if (action === 'test') {
      return createJsonResponse({
        status: 'success',
        message: 'API is working!'
      });
    }
    
    // Return error for invalid action
    return createJsonResponse({
      status: 'error',
      message: 'Invalid action: ' + action
    });
    
  } catch (error) {
    Logger.log('ERROR in doGet: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Server error: ' + error.toString()
    });
  }
}

// ===== Update Row Data (H-N columns) =====
function addData(data) {
  try {
    Logger.log('Updating row data...');
    
    const sheet = getSheet();
    
    // Validate required fields
    if (!data.rowIndex) {
      return createJsonResponse({
        status: 'error',
        message: 'Missing row index'
      });
    }
    
    const rowIndex = parseInt(data.rowIndex);
    
    Logger.log('Updating row: ' + rowIndex);
    
    // Update H-N columns (columns 8-14)
    // Only update if values are provided
    if (data.colH !== undefined) sheet.getRange(rowIndex, 8).setValue(data.colH);
    if (data.colI !== undefined) sheet.getRange(rowIndex, 9).setValue(data.colI);
    if (data.colJ !== undefined) sheet.getRange(rowIndex, 10).setValue(data.colJ);
    if (data.colK !== undefined) sheet.getRange(rowIndex, 11).setValue(data.colK);
    if (data.colL !== undefined) sheet.getRange(rowIndex, 12).setValue(data.colL);
    if (data.colM !== undefined) sheet.getRange(rowIndex, 13).setValue(data.colM);
    if (data.colN !== undefined) sheet.getRange(rowIndex, 14).setValue(data.colN);
    
    Logger.log('Row updated successfully');
    
    return createJsonResponse({
      status: 'success',
      message: 'Row updated successfully'
    });
    
  } catch (error) {
    Logger.log('ERROR in addData: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Failed to update row: ' + error.toString()
    });
  }
}

// ===== Get Data from Sheet =====
function getData(userId) {
  try {
    Logger.log('Getting data from Sayfa1');
    
    const sheet = getSheet();
    const dataRange = sheet.getDataRange();
    const data = dataRange.getValues();
    
    Logger.log('Total rows: ' + data.length);
    
    if (data.length < 2) {
      return createJsonResponse({
        status: 'success',
        headers: [],
        items: [],
        count: 0
      });
    }
    
    // First row is headers (labels)
    const headers = {
      colA: data[0][0] || 'A',
      colB: data[0][1] || 'B',
      colC: data[0][2] || 'C',
      colD: data[0][3] || 'D',
      colE: data[0][4] || 'E',
      colF: data[0][5] || 'F',
      colG: data[0][6] || 'G',
      colH: data[0][7] || 'H',
      colI: data[0][8] || 'I',
      colJ: data[0][9] || 'J',
      colK: data[0][10] || 'K',
      colL: data[0][11] || 'L',
      colM: data[0][12] || 'M',
      colN: data[0][13] || 'N'
    };
    
    // Skip header row (row 0), start from row 1
    const items = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      // Skip empty rows
      if (!row[0] && !row[1] && !row[2]) continue;
      
      items.push({
        rowIndex: i + 1,  // Actual row number in sheet (1-indexed)
        // A-G columns (read-only)
        colA: row[0] || '',
        colB: row[1] || '',
        colC: row[2] || '',
        colD: row[3] || '',
        colE: row[4] || '',
        colF: row[5] || '',
        colG: row[6] || '',
        // H-N columns (editable)
        colH: row[7] || '',
        colI: row[8] || '',
        colJ: row[9] || '',
        colK: row[10] || '',
        colL: row[11] || '',
        colM: row[12] || '',
        colN: row[13] || ''
      });
    }
    
    Logger.log('Found ' + items.length + ' items');
    
    return createJsonResponse({
      status: 'success',
      headers: headers,
      items: items,
      count: items.length
    });
    
  } catch (error) {
    Logger.log('ERROR in getData: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Failed to get data: ' + error.toString(),
      headers: {},
      items: []
    });
  }
}

// ===== Helper: Create JSON Response =====
function createJsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ===== Helper: Get or Create Sheet =====
function getSheet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      Logger.log('Creating new sheet: ' + SHEET_NAME);
      sheet = ss.insertSheet(SHEET_NAME);
      
      // Add header row
      const headers = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G',  // Read-only columns
        'H', 'I', 'J', 'K', 'L', 'M', 'N'   // Editable columns
      ];
      sheet.appendRow(headers);
      
      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, 14);
      headerRange.setFontWeight('bold');
      headerRange.setHorizontalAlignment('center');
      
      // Color read-only columns (A-G) in blue
      const readOnlyRange = sheet.getRange(1, 1, 1, 7);
      readOnlyRange.setBackground('#667eea');
      readOnlyRange.setFontColor('#ffffff');
      
      // Color editable columns (H-N) in green
      const editableRange = sheet.getRange(1, 8, 1, 7);
      editableRange.setBackground('#4facfe');
      editableRange.setFontColor('#ffffff');
      
      // Set column widths
      for (let i = 1; i <= 14; i++) {
        sheet.setColumnWidth(i, 150);
      }
      
      Logger.log('Sheet created and formatted');
    }
    
    return sheet;
    
  } catch (error) {
    Logger.log('ERROR in getSheet: ' + error.toString());
    throw error;
  }
}

// ===== Register New User (Pending Approval) =====
function registerUser(data) {
  try {
    Logger.log('Registering new user...');
    
    const usersSheet = getUsersSheet();
    
    // Check if user already exists
    const allData = usersSheet.getDataRange().getValues();
    for (let i = 1; i < allData.length; i++) {
      if (allData[i][2] === data.userId) { // Column C: User ID
        Logger.log('User already exists');
        return createJsonResponse({
          status: 'exists',
          message: 'User already registered',
          approved: allData[i][0] === 'approved'
        });
      }
    }
    
    // Add new user with pending status
    usersSheet.appendRow([
      'pending',        // A: Permission (pending by default)
      data.userName,    // B: User Name
      data.userId,      // C: User ID
      new Date().toISOString()  // D: Registration timestamp
    ]);
    
    Logger.log('New user registered with pending status');
    
    return createJsonResponse({
      status: 'success',
      message: 'User registered, awaiting admin approval',
      approved: false
    });
    
  } catch (error) {
    Logger.log('ERROR in registerUser: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Failed to register user: ' + error.toString()
    });
  }
}

// ===== Check User Approval Status =====
function checkUserApproval(userId) {
  try {
    Logger.log('Checking approval for userId: ' + userId);
    
    const usersSheet = getUsersSheet();
    const data = usersSheet.getDataRange().getValues();
    
    // Search for user
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      if (row[2] === userId) { // Column C: User ID
        const permission = row[0]; // Column A: Permission
        const approved = permission === 'approved';
        
        Logger.log('User found. Permission: ' + permission);
        
        return createJsonResponse({
          status: 'success',
          approved: approved,
          permission: permission,
          userName: row[1]
        });
      }
    }
    
    // User not found
    Logger.log('User not found');
    return createJsonResponse({
      status: 'not_found',
      approved: false,
      message: 'User not registered'
    });
    
  } catch (error) {
    Logger.log('ERROR in checkUserApproval: ' + error.toString());
    return createJsonResponse({
      status: 'error',
      message: 'Failed to check user approval: ' + error.toString(),
      approved: false
    });
  }
}

// ===== Helper: Get or Create Users Sheet =====
function getUsersSheet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = 'Users';
    let sheet = ss.getSheetByName(sheetName);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      Logger.log('Creating new Users sheet');
      sheet = ss.insertSheet(sheetName);
      
      // Add header row
      const headers = [
        'Permission',
        'User Name',
        'User ID',
        'Registration Date'
      ];
      sheet.appendRow(headers);
      
      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, 4);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#f5576c');
      headerRange.setFontColor('#ffffff');
      headerRange.setHorizontalAlignment('center');
      
      // Set column widths
      sheet.setColumnWidth(1, 120); // Permission
      sheet.setColumnWidth(2, 200); // User Name
      sheet.setColumnWidth(3, 250); // User ID
      sheet.setColumnWidth(4, 180); // Registration Date
      
      Logger.log('Users sheet created and formatted');
    }
    
    return sheet;
    
  } catch (error) {
    Logger.log('ERROR in getUsersSheet: ' + error.toString());
    throw error;
  }
}

// ===== Test Functions (Run these from Apps Script editor) =====

function testAddData() {
  const testData = {
    action: 'add',
    permission: 'user',
    userName: 'Test Kullanıcı',
    userId: 'user_test_' + Date.now(),
    title: 'Test Başlık',
    content: 'Bu bir test içeriğidir.',
    timestamp: new Date().toISOString()
  };
  
  const result = addData(testData);
  Logger.log('Test Result: ' + result.getContent());
}

function testGetData() {
  // Replace with an actual user ID from your sheet
  const result = getData('user_test_123');
  Logger.log('Test Result: ' + result.getContent());
}

function testCreateSheet() {
  try {
    const sheet = getSheet();
    Logger.log('Sheet ready: ' + sheet.getName());
  } catch (error) {
    Logger.log('Error: ' + error.toString());
  }
}
