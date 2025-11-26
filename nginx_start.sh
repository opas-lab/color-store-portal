#!/bin/bash
set -e

# 加载环境变量文件
source /home/service/app/env.sh

# 检查变量是否存在
if [ -z "$api_base_url" ]; then
    echo "错误：未在 env.sh 中找到 api_base_url 变量！"
    exit 1
fi


cp nginx.conf /etc/nginx/conf.d

# 2. 再替换占位符（操作刚拷贝的文件）
sed -i "s|API_BASE_URL|${api_base_url}|g" /etc/nginx/conf.d/nginx.conf

nginx