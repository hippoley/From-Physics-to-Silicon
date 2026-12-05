# Offline lab / 离线实验室

## Start here / 开始实验

1. Extract the entire ZIP archive (not just `index.html`). / 解压整个 ZIP，而不是只解压首页。
2. Open `index.html` in a current desktop browser. / 使用现代桌面浏览器打开首页。
3. Explore the six missions: field, copper transport, wiring, energy exchange, chip rescue and evidence. / 探索电场、铜线输运、接线、储能、芯片救援及证据实验室。

> GitHub's source viewer is not a running web application. / GitHub 文件预览不是可运行网页。

No API key, backend or package installation is required for the bundled labs. External references need internet access. / 内置实验无需 API 密钥、后端或安装依赖；外部参考链接需要联网。

If local file access is restricted, run the following command inside the extracted folder and open http://localhost:8000/. / 如浏览器限制本地文件访问，在解压目录执行以下命令，再打开上述地址。

```sh
python -m http.server 8000
```

## Integrity / 完整性

`SOURCE-REVISION.txt` identifies the source commit. / 该文件记录构建使用的 Git 提交。
`SHA256SUMS` records file integrity. On compatible systems run `sha256sum -c SHA256SUMS`. These hashes do not establish publisher authenticity or independent simulator validity. / 校验文件完整性，但不能证明发布者身份或外部求解器有效性。

## Limits / 边界

The models are simplified educational demonstrations, not certified engineering tools. Ohmlet is not bundled. / 模型是简化教学实验，并非认证工程工具；离线包不包含 Ohmlet。

Report reproducible counterexamples / 提交可复现反例：[Issues](https://github.com/hippoley/From-Physics-to-Silicon/issues).
