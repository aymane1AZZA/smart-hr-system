USE SmartHR_DB;
GO

UPDATE dbo.sys_user
SET password = '$2a$10$dpNkgYfdw2ph3rwHifVE8OUfFaSGK9Q5vMw7pBF81tKZOK6TJY08i',
    updated_at = SYSDATETIME()
WHERE username = 'admin';
GO

SELECT username, email, full_name, status
FROM dbo.sys_user
WHERE username = 'admin';
GO
