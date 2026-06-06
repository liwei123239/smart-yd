# EC2 Nginx 部署

## 前置条件
- 本机可执行 `ssh`、`scp`、`tar`。
- EC2 安全组放通 22 和 80 端口。
- EC2 用户拥有 `sudo` 权限。
- 本机已有可连接 EC2 的 SSH private key。

## 部署命令

```powershell
npm run deploy:ec2 -- -HostName <EC2_PUBLIC_IP_OR_DOMAIN> -User ubuntu -KeyPath C:\path\to\key.pem
```

如需绑定域名：

```powershell
npm run deploy:ec2 -- -HostName <EC2_PUBLIC_IP_OR_DOMAIN> -User ubuntu -KeyPath C:\path\to\key.pem -Domain example.com
```

默认远端目录是 `/var/www/smart-yd`，脚本会创建 release 目录并把 `current` 符号链接切到最新构建。

## AWS MCP

已在本机 Codex 配置中添加 AWS MCP：

```toml
[mcp_servers.aws_mcp]
command = 'C:\Users\W\.local\bin\uvx.exe'
args = [
  "mcp-proxy-for-aws@latest",
  "https://aws-mcp.us-east-1.api.aws/mcp",
  "--metadata", "AWS_REGION=us-east-1"
]
startup_timeout_sec = 60
```

使用前需要在本机完成 AWS CLI 登录：

```powershell
aws login
aws sts get-caller-identity
```

修改 MCP 配置后需要重启 Codex 使新 server 生效。
