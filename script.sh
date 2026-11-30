#!/bin/bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
git branch --merged | grep -v "^\*\|develop\|main" | xargs git branch -d
