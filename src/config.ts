import { config } from 'dotenv';
import { MySQLConfig } from './types.js';

config();

export function getMySQLConfig(): MySQLConfig {
  return {
    host: process.env.MYSQL_HOST || 'localhost',
    port: parseInt(process.env.MYSQL_PORT || '3306'),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE,
    ssl: process.env.MYSQL_SSL === 'true'
  };
}

export function getServerConfig() {
  return {
    name: process.env.MCP_SERVER_NAME || 'mysql-server',
    version: process.env.MCP_SERVER_VERSION || '1.0.0'
  };
}