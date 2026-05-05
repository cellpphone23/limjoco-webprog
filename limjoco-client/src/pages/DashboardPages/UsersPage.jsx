import { useState, useMemo } from 'react';
import {
    Alert,
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    IconButton,
    InputAdornment,
    MenuItem,
    Paper,
    Stack,
    Switch,
    TextField,
    Typography,
    useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import { DataGrid } from '@mui/x-data-grid';
import usersSeed from '../../data/users.json?raw';

const roles = ['admin', 'editor', 'viewer'];
const genders = ['male', 'female', 'other'];

const blankForm = {
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    contactNumber: '',
    email: '',
    role: 'editor',
    username: '',
    password: '',
    address: '',
    isActive: true,
};

const blankFilters = {
    search: '',
    role: '',
    gender: '',
    status: '',
};

const labelize = (value) =>
    value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : '';

const loadUsers = () => {
    try {
        return {
            users: JSON.parse(usersSeed).map((user, index) => ({
                id: Number(user.id) || index + 1,
                firstName: String(user.firstName ?? '').trim(),
                lastName: String(user.lastName ?? '').trim(),
                age: String(user.age ?? '').trim(),
                gender: genders.includes(String(user.gender ?? '').trim().toLowerCase())
                    ? String(user.gender ?? '').trim().toLowerCase()
                    : '',
                contactNumber: String(user.contactNumber ?? '').trim(),
                email: String(user.email ?? '').trim().toLowerCase(),
                role: roles.includes(String(user.role ?? '').trim().toLowerCase())
                    ? String(user.role ?? '').trim().toLowerCase()
                    : 'editor',
                username: String(user.username ?? '').trim().toLowerCase(),
                password: String(user.password ?? '').trim(),
                address: String(user.address ?? '').trim(),
                isActive: typeof user.isActive === 'boolean' ? user.isActive : true,
            })),
            error: '',
        };
    } catch {
        return {
            users: [],
            error: 'Unable to read users from src/data/users.json.',
        };
    }
};

const seed = loadUsers();

const UsersPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [users, setUsers] = useState(seed.users);
    const [modal, setModal] = useState({ open: false, id: null });
    const [form, setForm] = useState({ ...blankForm });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [filters, setFilters] = useState({ ...blankFilters });
    const [paginationModel, setPaginationModel] = useState({ pageSize: 5, page: 0 });

    // ── Derived filtered rows ──────────────────────────────────────────────
    const filteredUsers = useMemo(() => {
        const q = filters.search.trim().toLowerCase();
        return users.filter((u) => {
            if (q) {
                const haystack = [u.firstName, u.lastName, u.email, u.username]
                    .join(' ')
                    .toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            if (filters.role && u.role !== filters.role) return false;
            if (filters.gender && u.gender !== filters.gender) return false;
            if (filters.status === 'active' && !u.isActive) return false;
            if (filters.status === 'inactive' && u.isActive) return false;
            return true;
        });
    }, [users, filters]);

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    const handleFilterChange = ({ target: { name, value } }) => {
        setFilters((prev) => ({ ...prev, [name]: value }));
        setPaginationModel((prev) => ({ ...prev, page: 0 }));
    };

    const clearFilters = () => {
        setFilters({ ...blankFilters });
        setPaginationModel((prev) => ({ ...prev, page: 0 }));
    };

    // ── Form helpers ───────────────────────────────────────────────────────
    const resetForm = () => {
        setForm({ ...blankForm });
        setErrors({});
    };

    const openModal = (user) => {
        setModal({ open: true, id: user?.id ?? null });
        setForm(user ? { ...blankForm, ...user } : { ...blankForm });
        setErrors({});
    };

    const closeModal = () => {
        setModal({ open: false, id: null });
        setShowPassword(false);
        resetForm();
    };

    const handleChange = ({ target: { name, value, checked, type } }) => {
        setForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const nextErrors = {};
        const email = form.email.trim().toLowerCase();
        const username = form.username.trim().toLowerCase();

        // ── Required field checks ──────────────────────────────────────────
        [
            ['firstName', 'First name'],
            ['lastName', 'Last name'],
            ['age', 'Age'],
            ['gender', 'Gender'],
            ['contactNumber', 'Contact number'],
            ['email', 'Email'],
            ['role', 'Role'],
            ['username', 'Username'],
            ['password', 'Password'],
            ['address', 'Address'],
        ].forEach(([key, label]) => {
            if (!String(form[key]).trim()) {
                nextErrors[key] = `${label} is required.`;
            }
        });

        // ── Age: numbers only ──────────────────────────────────────────────
        if (!nextErrors.age) {
            if (!/^\d+$/.test(form.age.trim())) {
                nextErrors.age = 'Age must be a number (e.g. 25).';
            } else {
                const ageNum = Number(form.age.trim());
                if (ageNum < 1 || ageNum > 120) {
                    nextErrors.age = 'Age must be between 1 and 120.';
                }
            }
        }

        // ── Contact number: exactly 11 digits ─────────────────────────────
        if (!nextErrors.contactNumber) {
            if (!/^\d{11}$/.test(form.contactNumber.trim())) {
                nextErrors.contactNumber = 'Contact number must be exactly 11 digits (e.g. 09171234567).';
            }
        }

        // ── Email: valid format ────────────────────────────────────────────
        if (!nextErrors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nextErrors.email = 'Enter a valid email address (e.g. name@email.com).';
        }

        if (
            !nextErrors.email &&
            users.some((user) => user.id !== modal.id && user.email === email)
        ) {
            nextErrors.email = 'Email address already exists.';
        }

        // ── Username: no spaces ────────────────────────────────────────────
        if (!nextErrors.username) {
            if (/\s/.test(form.username)) {
                nextErrors.username = 'Username must not contain spaces.';
            } else if (
                users.some((user) => user.id !== modal.id && user.username === username)
            ) {
                nextErrors.username = 'Username already exists.';
            }
        }

        // ── Password: at least 8 characters ───────────────────────────────
        if (!nextErrors.password && form.password.length < 8) {
            nextErrors.password = 'Password must be at least 8 characters long.';
        }

        return nextErrors;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validate();

        if (Object.keys(nextErrors).length) {
            setErrors(nextErrors);
            return;
        }

        const nextUser = {
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            age: form.age.trim(),
            gender: form.gender.trim().toLowerCase(),
            contactNumber: form.contactNumber.trim(),
            email: form.email.trim().toLowerCase(),
            role: form.role.trim().toLowerCase(),
            username: form.username.trim().toLowerCase(),
            password: form.password,
            address: form.address.trim(),
            isActive: form.isActive,
        };

        setUsers((prev) =>
            modal.id
                ? prev.map((user) =>
                      user.id === modal.id ? { ...user, ...nextUser } : user
                  )
                : [
                      ...prev,
                      {
                          id:
                              prev.reduce(
                                  (max, user) => Math.max(max, Number(user.id) || 0),
                                  0
                              ) + 1,
                          ...nextUser,
                      },
                  ]
        );

        closeModal();
    };

    const toggleStatus = (id) => {
        setUsers((prev) =>
            prev.map((user) =>
                user.id === id ? { ...user, isActive: !user.isActive } : user
            )
        );
    };

    const fieldProps = (name, label, extra = {}) => ({
        name,
        label,
        value: form[name],
        onChange: handleChange,
        error: Boolean(errors[name]),
        helperText: errors[name],
        fullWidth: true,
        ...extra,
    });

    const columns = [
        { field: 'id', headerName: 'ID', width: 88 },
        {
            field: 'fullName',
            headerName: 'Full Name',
            flex: 1,
            minWidth: 178,
            valueGetter: (_, row) => `${row.firstName} ${row.lastName}`.trim(),
        },
        { field: 'username', headerName: 'Username', minWidth: 158 },
        {
            field: 'gender',
            headerName: 'Gender',
            minWidth: 118,
            valueFormatter: (_, row) => labelize(row.gender),
        },
        { field: 'contactNumber', headerName: 'Contact Number', minWidth: 168 },
        { field: 'email', headerName: 'Email', flex: 1.1, minWidth: 228 },
        {
            field: 'role',
            headerName: 'Role',
            minWidth: 128,
            valueFormatter: (_, row) => labelize(row.role),
        },
        {
            field: 'status',
            headerName: 'Status',
            minWidth: 128,
            sortable: false,
            filterable: false,
            renderCell: ({ row }) => (
                <Chip
                    size="small"
                    label={row.isActive ? 'Active' : 'Inactive'}
                    color={row.isActive ? 'success' : 'default'}
                    variant={row.isActive ? 'filled' : 'outlined'}
                />
            ),
        },
        {
            field: 'actions',
            headerName: 'Actions',
            minWidth: 228,
            sortable: false,
            filterable: false,
            renderCell: ({ row }) => (
                <Stack direction="row" spacing={1} sx={{ py: 0.5 }}>
                    <Button
                        size="small"
                        variant="outlined"
                        onClick={() => openModal(row)}
                    >
                        Edit
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        color={row.isActive ? 'warning' : 'success'}
                        onClick={() => toggleStatus(row.id)}
                    >
                        {row.isActive ? 'Disable' : 'Activate'}
                    </Button>
                </Stack>
            ),
        },
    ];

    // Dark navy palette matching the app theme
    const navy = {
        bg:        '#0f1724',
        paper:     '#1a2332',
        card:      '#1e2d3d',
        border:    '#2a3a4a',
        text:      '#e2e8f0',
        muted:     '#94a3b8',
        accent:    '#3b82f6',
        accentHov: '#2563eb',
    };

    const inputSx = {
        '& .MuiOutlinedInput-root': {
            backgroundColor: navy.card,
            color: navy.text,
            '& fieldset': { borderColor: navy.border },
            '&:hover fieldset': { borderColor: navy.accent },
            '&.Mui-focused fieldset': { borderColor: navy.accent },
        },
        '& .MuiInputLabel-root': { color: navy.muted },
        '& .MuiInputLabel-root.Mui-focused': { color: navy.accent },
        '& .MuiSelect-icon': { color: navy.muted },
        '& input::placeholder': { color: navy.muted, opacity: 1 },
        '& .MuiInputAdornment-root svg': { color: navy.muted },
    };

    return (
        <Box sx={{ width: '100%', minWidth: 0, color: navy.text }}>
            {/* ── Page header ── */}
            <Box
                sx={{
                    mb: 3,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2,
                    flexWrap: 'wrap',
                }}
            >
                <Typography variant="h4" sx={{ color: navy.text, fontWeight: 700 }}>
                    Users
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => openModal()}
                    sx={{
                        width: { xs: '100%', sm: 'auto' },
                        backgroundColor: navy.accent,
                        '&:hover': { backgroundColor: navy.accentHov },
                        fontWeight: 600,
                        textTransform: 'none',
                        px: 3,
                    }}
                >
                    Add User
                </Button>
            </Box>

            {seed.error ? (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {seed.error}
                </Alert>
            ) : null}

            {/* ── Search & Filter bar ── */}
            <Box
                sx={{
                    p: { xs: 1.5, sm: 2 },
                    mb: 2,
                    backgroundColor: navy.paper,
                    border: `1px solid ${navy.border}`,
                    borderRadius: 2,
                }}
            >
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    alignItems={{ sm: 'center' }}
                    flexWrap="wrap"
                    useFlexGap
                >
                    {/* Search input */}
                    <TextField
                        name="search"
                        placeholder="Search by name, email or username..."
                        value={filters.search}
                        onChange={handleFilterChange}
                        size="small"
                        sx={{ flex: 2, minWidth: 220, ...inputSx }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" sx={{ color: navy.muted }} />
                                </InputAdornment>
                            ),
                            endAdornment: filters.search ? (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        onClick={() =>
                                            setFilters((p) => ({ ...p, search: '' }))
                                        }
                                        sx={{ color: navy.muted }}
                                    >
                                        <ClearIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ) : null,
                        }}
                    />

                    {/* Role dropdown */}
                    <TextField
                        select
                        name="role"
                        label="Role"
                        value={filters.role}
                        onChange={handleFilterChange}
                        size="small"
                        sx={{ flex: 1, minWidth: 130, ...inputSx }}
                        SelectProps={{ MenuProps: { PaperProps: { sx: { backgroundColor: navy.card, color: navy.text } } } }}
                    >
                        <MenuItem value="">All Roles</MenuItem>
                        {roles.map((r) => (
                            <MenuItem key={r} value={r}>{labelize(r)}</MenuItem>
                        ))}
                    </TextField>

                    {/* Gender dropdown */}
                    <TextField
                        select
                        name="gender"
                        label="Gender"
                        value={filters.gender}
                        onChange={handleFilterChange}
                        size="small"
                        sx={{ flex: 1, minWidth: 130, ...inputSx }}
                        SelectProps={{ MenuProps: { PaperProps: { sx: { backgroundColor: navy.card, color: navy.text } } } }}
                    >
                        <MenuItem value="">All Genders</MenuItem>
                        {genders.map((g) => (
                            <MenuItem key={g} value={g}>{labelize(g)}</MenuItem>
                        ))}
                    </TextField>

                    {/* Status dropdown */}
                    <TextField
                        select
                        name="status"
                        label="Status"
                        value={filters.status}
                        onChange={handleFilterChange}
                        size="small"
                        sx={{ flex: 1, minWidth: 130, ...inputSx }}
                        SelectProps={{ MenuProps: { PaperProps: { sx: { backgroundColor: navy.card, color: navy.text } } } }}
                    >
                        <MenuItem value="">All Status</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                    </TextField>

                    {/* Clear button */}
                    {activeFilterCount > 0 && (
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<FilterListIcon />}
                            onClick={clearFilters}
                            sx={{
                                whiteSpace: 'nowrap',
                                borderColor: navy.border,
                                color: navy.muted,
                                '&:hover': { borderColor: navy.accent, color: navy.accent, backgroundColor: 'transparent' },
                                textTransform: 'none',
                            }}
                        >
                            Clear ({activeFilterCount})
                        </Button>
                    )}
                </Stack>

                {/* Result count */}
                <Typography
                    variant="caption"
                    sx={{ mt: 1, display: 'block', color: navy.muted }}
                >
                    Showing {filteredUsers.length} of {users.length} user
                    {users.length !== 1 ? 's' : ''}
                </Typography>
            </Box>

            {/* ── Data table ── */}
            <Box
                sx={{
                    backgroundColor: navy.paper,
                    border: `1px solid ${navy.border}`,
                    borderRadius: 2,
                    overflow: 'hidden',
                }}
            >
                {filteredUsers.length ? (
                    <Box sx={{ height: { xs: 460, sm: 520 }, width: '100%' }}>
                        <DataGrid
                            rows={filteredUsers}
                            columns={columns}
                            disableRowSelectionOnClick
                            pageSizeOptions={[5, 10]}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            sx={{
                                border: 'none',
                                color: navy.text,
                                backgroundColor: navy.paper,
                                '& .MuiDataGrid-columnHeaders': {
                                    backgroundColor: navy.card,
                                    color: navy.accent,
                                    borderBottom: `1px solid ${navy.border}`,
                                },
                                '& .MuiDataGrid-columnHeader': {
                                    outline: 'none',
                                    backgroundColor: navy.card,
                                },
                                '& .MuiDataGrid-columnHeaderTitle': {
                                    color: navy.accent,
                                    fontWeight: 600,
                                },
                                '& .MuiDataGrid-cell': {
                                    outline: 'none',
                                    borderBottom: `1px solid ${navy.border}`,
                                    color: navy.text,
                                },
                                '& .MuiDataGrid-row:hover': {
                                    backgroundColor: navy.card,
                                },
                                '& .MuiDataGrid-row.Mui-selected': {
                                    backgroundColor: `${navy.accent}22`,
                                },
                                '& .MuiDataGrid-footerContainer': {
                                    backgroundColor: navy.card,
                                    borderTop: `1px solid ${navy.border}`,
                                    color: navy.muted,
                                },
                                '& .MuiTablePagination-root': { color: navy.muted },
                                '& .MuiTablePagination-selectIcon': { color: navy.muted },
                                '& .MuiIconButton-root': { color: navy.muted },
                                '& .MuiIconButton-root.Mui-disabled': { color: `${navy.muted}55` },
                                '& .MuiDataGrid-sortIcon': { color: navy.accent },
                                '& .MuiDataGrid-menuIconButton': { color: navy.muted },
                                '& .MuiCheckbox-root': { color: navy.muted },
                                '& .MuiDataGrid-scrollbar': { scrollbarColor: `${navy.border} transparent` },
                            }}
                        />
                    </Box>
                ) : (
                    <Alert
                        severity="info"
                        sx={{
                            m: 2,
                            backgroundColor: `${navy.accent}18`,
                            color: navy.text,
                            border: `1px solid ${navy.accent}44`,
                        }}
                    >
                        {users.length === 0
                            ? 'No users found. Use Add User to create your first record.'
                            : 'No users match the current search or filters.'}
                    </Alert>
                )}
            </Box>

            {/* ── Add / Edit Dialog ── */}
            <Dialog
                open={modal.open}
                onClose={closeModal}
                fullWidth
                fullScreen={isMobile}
                maxWidth="md"
                PaperProps={{
                    sx: {
                        backgroundColor: navy.paper,
                        color: navy.text,
                        border: `1px solid ${navy.border}`,
                    },
                }}
            >
                <Box component="form" onSubmit={handleSubmit}>
                    <DialogTitle
                        sx={{
                            color: navy.text,
                            borderBottom: `1px solid ${navy.border}`,
                            fontWeight: 700,
                        }}
                    >
                        {modal.id ? 'Edit User' : 'Add User'}
                    </DialogTitle>
                    <DialogContent
                        dividers
                        sx={{
                            px: { xs: 2, sm: 3 },
                            borderColor: navy.border,
                            backgroundColor: navy.paper,
                        }}
                    >
                        <Stack spacing={2} sx={{ pt: 1 }}>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField {...fieldProps('firstName', 'First Name')} sx={inputSx} />
                                <TextField {...fieldProps('lastName', 'Last Name')} sx={inputSx} />
                            </Stack>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField {...fieldProps('age', 'Age')} sx={inputSx} />
                                <TextField
                                    {...fieldProps('gender', 'Gender', { select: true })}
                                    sx={inputSx}
                                    SelectProps={{ MenuProps: { PaperProps: { sx: { backgroundColor: navy.card, color: navy.text } } } }}
                                >
                                    {genders.map((gender) => (
                                        <MenuItem key={gender} value={gender}>{labelize(gender)}</MenuItem>
                                    ))}
                                </TextField>
                            </Stack>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField {...fieldProps('contactNumber', 'Contact Number')} sx={inputSx} />
                                <TextField {...fieldProps('email', 'Email Address', { type: 'email' })} sx={inputSx} />
                            </Stack>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                <TextField
                                    {...fieldProps('role', 'Role', { select: true })}
                                    sx={inputSx}
                                    SelectProps={{ MenuProps: { PaperProps: { sx: { backgroundColor: navy.card, color: navy.text } } } }}
                                >
                                    {roles.map((role) => (
                                        <MenuItem key={role} value={role}>{labelize(role)}</MenuItem>
                                    ))}
                                </TextField>
                                <TextField {...fieldProps('username', 'Username')} sx={inputSx} />
                            </Stack>
                            <TextField
                                {...fieldProps('password', 'Password', {
                                    type: showPassword ? 'text' : 'password',
                                    slotProps: {
                                        input: {
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        edge="end"
                                                        onClick={() => setShowPassword((prev) => !prev)}
                                                        onMouseDown={(e) => e.preventDefault()}
                                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                                        sx={{ color: navy.muted }}
                                                    >
                                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    },
                                })}
                                sx={inputSx}
                            />
                            <TextField
                                {...fieldProps('address', 'Address', { multiline: true, rows: 3 })}
                                sx={inputSx}
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        name="isActive"
                                        checked={form.isActive}
                                        onChange={handleChange}
                                        sx={{
                                            '& .MuiSwitch-switchBase.Mui-checked': { color: navy.accent },
                                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: navy.accent },
                                        }}
                                    />
                                }
                                label={
                                    <Typography sx={{ color: navy.text }}>
                                        {form.isActive ? 'User status: Active' : 'User status: Inactive'}
                                    </Typography>
                                }
                            />
                        </Stack>
                    </DialogContent>
                    <DialogActions
                        sx={{
                            px: 3,
                            py: 2,
                            borderTop: `1px solid ${navy.border}`,
                            backgroundColor: navy.card,
                        }}
                    >
                        <Button
                            onClick={closeModal}
                            sx={{
                                color: navy.muted,
                                textTransform: 'none',
                                '&:hover': { color: navy.text, backgroundColor: `${navy.border}66` },
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            sx={{
                                backgroundColor: navy.accent,
                                '&:hover': { backgroundColor: navy.accentHov },
                                textTransform: 'none',
                                fontWeight: 600,
                                px: 3,
                            }}
                        >
                            {modal.id ? 'Update User' : 'Save User'}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </Box>
    );
};

export default UsersPage;
