# 👥 Admin Accounts - Silent Voice Nepal

## Current Admin Accounts

### Admin 1 - Owner/Creator
- **Username**: `dhanrajsah`
- **Password**: `Dhanuu@8591`
- **Name**: Dhanraj Sah
- **Role**: Owner & Creator

### Admin 2 - Co-Administrator
- **Username**: `heena`
- **Password**: `heena@#1878`
- **Name**: Heena
- **Role**: Co-Administrator

---

## How to Login

1. **Go to Admin Panel**: 
   - Open `admin/login.html`
   - Or visit: `http://localhost:8080/admin/login.html`

2. **Enter Credentials**:
   - Choose any admin account above
   - Enter username and password
   - Click "Login"

3. **Access Dashboard**:
   - After successful login, you'll be redirected to dashboard
   - Your name will appear: "Welcome, [Your Name]!"

---

## Add More Admins

To add additional admin accounts, edit the `admin/login.js` file:

```javascript
// Admin accounts list
const admins = [
    { username: 'dhanrajsah', password: 'Dhanuu@8591', name: 'Dhanraj Sah' },
    { username: 'heena', password: 'heena@#1878', name: 'Heena' },
    // Add new admin here:
    { username: 'newadmin', password: 'YourPassword123', name: 'New Admin Name' }
];
```

### Steps to Add New Admin:

1. Open `admin/login.js`
2. Find the `admins` array
3. Add a new line with format:
   ```javascript
   { username: 'username', password: 'password', name: 'Full Name' }
   ```
4. Save the file
5. New admin can now login!

---

## Security Features

✅ **Multiple Admin Support**: Up to unlimited admins
✅ **Session Tracking**: Logged in admin info saved
✅ **Welcome Message**: Shows admin name on dashboard
✅ **Secure Logout**: Clears session data
✅ **Login Validation**: Checks credentials before access

---

## Admin Permissions

All admins have **full access** to:
- ✅ Add new posts
- ✅ Edit existing posts
- ✅ Delete posts
- ✅ Upload images/videos
- ✅ Change site settings
- ✅ Upload profile picture & banner
- ✅ Manage all content

---

## Change Admin Password

### For Dhanraj Sah Account:
1. Open `admin/login.js`
2. Find: `{ username: 'dhanrajsah', password: 'Dhanuu@8591', name: 'Dhanraj Sah' }`
3. Change the password value
4. Save file

### For Heena Account:
1. Open `admin/login.js`
2. Find: `{ username: 'heena', password: 'heena@#1878', name: 'Heena' }`
3. Change the password value
4. Save file

---

## Login Tracking

When you login, the system stores:
- ✅ Your username
- ✅ Your display name
- ✅ Login timestamp

This info is used to:
- Show welcome message
- Track who made changes
- Maintain session

---

## Logout Process

When you click "Logout":
1. Confirmation dialog appears
2. Session data is cleared
3. Redirected to login page
4. Must login again to access dashboard

---

## Example Usage

### Scenario: Team of 3 Admins

**Admin Setup:**
```javascript
const admins = [
    { username: 'dhanrajsah', password: 'Dhanuu@8591', name: 'Dhanraj Sah' },
    { username: 'editor1', password: 'Editor@123', name: 'Ram Sharma' },
    { username: 'editor2', password: 'Editor@456', name: 'Sita Gurung' }
];
```

**Each admin can:**
- Login independently
- Manage posts
- See their name on dashboard
- Work simultaneously (if published online)

---

## Best Practices

### Password Security:
✅ Use strong passwords (8+ characters)
✅ Mix uppercase, lowercase, numbers, symbols
✅ Change passwords regularly
✅ Don't share passwords

### Username Guidelines:
✅ Use unique usernames
✅ Lowercase recommended
✅ No spaces (use underscore if needed)
✅ Easy to remember

### Admin Management:
✅ Keep list of all admins
✅ Remove old admin accounts
✅ Assign clear roles/names
✅ Update documentation when adding admins

---

## Troubleshooting

### "Invalid username or password"
- ✓ Check spelling of username
- ✓ Check password (case-sensitive)
- ✓ Verify account exists in login.js

### Dashboard shows wrong name
- ✓ Clear browser localStorage
- ✓ Login again with correct account

### Can't access dashboard
- ✓ Make sure you logged in first
- ✓ Check login.js has your account
- ✓ Try different browser

---

## Future Enhancements

For production website, consider:
- 🔐 Backend authentication (Firebase, Node.js)
- 🔐 Password encryption
- 🔐 Role-based permissions
- 🔐 Activity logging
- 🔐 Password reset functionality
- 🔐 Two-factor authentication

---

## Quick Reference

| Account | Username | Password | Name |
|---------|----------|----------|------|
| Owner | dhanrajsah | Dhanuu@8591 | Dhanraj Sah |
| Co-Admin | heena | heena@#1878 | Heena |

**Login URL**: `admin/login.html`

---

**Last Updated**: 2025-10-24
**Managed By**: Dhanraj Sah
**Website**: Silent Voice Nepal
