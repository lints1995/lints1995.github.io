# !/bin/zsh
yarn build
# 提交
git pull origin main
git add .
read -p "commit信息：" description
git commit -m $description
git push origin main
