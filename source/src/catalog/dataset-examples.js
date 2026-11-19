(function(root){
  'use strict';
  const examples={
  "deepswe": {
    "id": "AX-DEMO-DEEPSWE-01",
    "dataset_id": "deepswe",
    "title": "修复静态路由被参数路由覆盖",
    "prompt": "给定起始路由与行为规格，使 /users/new 优先匹配静态路由；/users/42 继续匹配参数路由。修改路由选择逻辑，保留既有接口。",
    "inputs": [
      {
        "kind": "code",
        "name": "routes.json",
        "language": "json",
        "text": "[\n  {\"path\": \"/users/:id\", \"handler\": \"user_detail\"},\n  {\"path\": \"/users/new\", \"handler\": \"new_user\"}\n]"
      },
      {
        "kind": "table",
        "name": "behavior_cases.csv",
        "columns": [
          "输入路径",
          "预期匹配",
          "原行为示意"
        ],
        "rows": [
          [
            "/users/new",
            "new_user",
            "user_detail"
          ],
          [
            "/users/42",
            "user_detail",
            "user_detail"
          ],
          [
            "/health",
            "既有行为",
            "保持兼容"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "diff",
      "name": "route_priority.diff",
      "language": "diff",
      "text": "--- router.py\n+++ router.py\n- for route in routes:\n+ ordered = sorted(routes, key=lambda r: r[\"path\"].count(\":\"))\n+ for route in ordered:\n      if match(route[\"path\"], request.path):\n          return route[\"handler\"]"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "静态优先",
        "expected": "/users/new → new_user"
      },
      {
        "label": "参数匹配",
        "expected": "/users/42 → user_detail"
      },
      {
        "label": "回归",
        "expected": "既有接口行为不变"
      }
    ],
    "stages": [
      {
        "label": "复现问题",
        "action": "对照路径与预期匹配。",
        "observation": "参数路由在输入顺序中靠前，可能覆盖静态路径。",
        "asset": "behavior_cases.csv"
      },
      {
        "label": "定位实现",
        "action": "检查路由遍历与优先级定义。",
        "observation": "只调整选择优先级，不修改处理器接口。",
        "asset": "routes.json"
      },
      {
        "label": "形成补丁",
        "action": "为此简化路径集合补充静态优先规则。",
        "observation": "补丁仅说明本示例中的优先级修改。",
        "asset": "route_priority.diff"
      },
      {
        "label": "约定验证",
        "action": "分开检查静态、参数与兼容性用例。",
        "observation": "展示验收条件，不展示实际通过结果。",
        "asset": "behavior_cases.csv"
      }
    ],
    "lane": "REPOSITORY / PATCH",
    "constraints": [
      "本示例限定为同层级静态与参数路径。",
      "复杂通配符与路由冲突需另行定义优先级。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "programbench": {
    "id": "AX-DEMO-PROGRAMBENCH-01",
    "dataset_id": "programbench",
    "title": "重建兼容的命令行文本工具",
    "prompt": "仅依据给定文档与黑盒行为表，重建兼容的文本处理命令行入口。需要覆盖正常输入、空输入和未知选项。",
    "inputs": [
      {
        "kind": "document",
        "name": "cli_contract.md",
        "title": "文本工具兼容规格",
        "sections": [
          {
            "heading": "接口",
            "text": "输入一行文本，--trim 去除首尾空白，--lower 将 ASCII 大写转为小写。",
            "highlight": false
          },
          {
            "heading": "错误条件",
            "text": "遇到未知选项，退出码为 2；正常处理以换行结束。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "blackbox_cases.csv",
        "columns": [
          "输入 / 选项",
          "参考输出",
          "退出码"
        ],
        "rows": [
          [
            "  AbC  / --trim --lower",
            "abc + 换行",
            "0"
          ],
          [
            "AbC / --lower",
            "abc + 换行",
            "0"
          ],
          [
            "空输入 / --trim",
            "单个换行",
            "0"
          ],
          [
            "AbC / --unknown",
            "未知选项错误",
            "2"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "document",
      "name": "compatibility_plan.md",
      "title": "替代程序与差分验证",
      "sections": [
        {
          "heading": "实现范围",
          "text": "解析参数、处理单行输入、规范化输出和退出码。",
          "highlight": false
        },
        {
          "heading": "参考产物",
          "text": "兼容命令行入口与上述参考行为；对每个案例逐项比较 stdout、stderr 和退出码。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "正常行为",
        "expected": "逐项匹配输出文本与换行"
      },
      {
        "label": "错误行为",
        "expected": "未知选项退出码为 2"
      },
      {
        "label": "差分检查",
        "expected": "比较 stdout / stderr / exit code"
      }
    ],
    "stages": [
      {
        "label": "读取契约",
        "action": "识别接口与错误语义。",
        "observation": "兼容目标包括错误行为，不只是正常输出。",
        "asset": "cli_contract.md"
      },
      {
        "label": "整理观察",
        "action": "把给定案例变成可复查的行为表。",
        "observation": "此处案例为作者提供的示意观察。",
        "asset": "blackbox_cases.csv"
      },
      {
        "label": "重建模块",
        "action": "分离参数解析、文本处理与命令行入口。",
        "observation": "形成可按同一输入比较的替代制品。",
        "asset": "compatibility_plan.md"
      },
      {
        "label": "差分设计",
        "action": "针对边界输入补充比较案例。",
        "observation": "保留参考输入与逐项判据。",
        "asset": "blackbox_cases.csv"
      }
    ],
    "lane": "BLACK-BOX / COMPATIBILITY",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "swe-marathon": {
    "id": "AX-DEMO-SWE-MARATHON-01",
    "dataset_id": "swe-marathon",
    "title": "将解析服务迁移至新语言",
    "prompt": "将给定行协议的解析核心迁移至 Rust，并保持协议和错误码一致。VALUE 允许继续包含等号，不能被多次切分。",
    "inputs": [
      {
        "kind": "document",
        "name": "protocol.md",
        "title": "行协议迁移规范",
        "sections": [
          {
            "heading": "输入",
            "text": "每行形如 KEY=VALUE，按第一个等号分割；KEY 非空且仅由 A–Z 或下划线组成。",
            "highlight": false
          },
          {
            "heading": "错误码",
            "text": "缺少等号返回 MISSING_SEPARATOR；KEY 无效返回 BAD_KEY。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "graph",
        "name": "module_map.svg",
        "title": "迁移模块边界",
        "nodes": [
          "行输入",
          "分割 / 校验",
          "协议响应"
        ],
        "edges": [
          [
            0,
            1
          ],
          [
            1,
            2
          ]
        ],
        "layout": "flow",
        "note": "结构示意"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "parser.rs",
      "language": "rust",
      "text": "fn parse_line(s: &str) -> Result<(&str, &str), &'static str> {\n    let (key, value) = s.split_once('=')\n        .ok_or(\"MISSING_SEPARATOR\")?;\n    if key.is_empty() || !key.chars().all(|c|\n        c.is_ascii_uppercase() || c == '_') {\n        return Err(\"BAD_KEY\");\n    }\n    Ok((key, value))\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "分割语义",
        "expected": "仅按第一个等号切分"
      },
      {
        "label": "错误码",
        "expected": "保留两类错误语义"
      },
      {
        "label": "系统兼容",
        "expected": "解析核心接入原有响应与构建入口"
      }
    ],
    "stages": [
      {
        "label": "划定边界",
        "action": "明确解析、校验与协议响应的关系。",
        "observation": "核心迁移不能改变外部契约。",
        "asset": "module_map.svg"
      },
      {
        "label": "核对规范",
        "action": "整理合法输入与异常输入。",
        "observation": "空 KEY、无分隔符与额外等号分别处理。",
        "asset": "protocol.md"
      },
      {
        "label": "实现迁移",
        "action": "提供遵循同一契约的解析核心。",
        "observation": "代码片段为参考产物示意，未构建。",
        "asset": "parser.rs"
      },
      {
        "label": "兼容检查",
        "action": "以共同协议用例检查新旧入口。",
        "observation": "构建与端到端验收需实际环境复跑。",
        "asset": "protocol.md"
      }
    ],
    "lane": "MIGRATION / SYSTEM CONTRACT",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "frontierswe": {
    "id": "AX-DEMO-FRONTIERSWE-01",
    "dataset_id": "frontierswe",
    "title": "优化计算内核并保留正确性",
    "prompt": "给定平方范数的循环实现，提出优化实现与可复现的比较方案。先核验数值结果，再在固定环境中测量性能。",
    "inputs": [
      {
        "kind": "code",
        "name": "baseline.py",
        "language": "python",
        "text": "def squared_norm(x):\n    total = 0.0\n    for value in x:\n        total += value * value\n    return total"
      },
      {
        "kind": "table",
        "name": "benchmark_plan.csv",
        "columns": [
          "条件",
          "本示例约定"
        ],
        "rows": [
          [
            "输入",
            "有限浮点向量"
          ],
          [
            "测试族",
            "小规模、长向量、全零与混合符号"
          ],
          [
            "资源",
            "同一环境与数据类型"
          ],
          [
            "性能结果",
            "未测量"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "candidate.py",
      "language": "python",
      "text": "import numpy as np\n\ndef squared_norm(x):\n    values = np.asarray(x, dtype=np.float64)\n    return float(np.dot(values, values))\n\n# 需要在约定输入与资源条件下验证。"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "数值一致",
        "expected": "按输入规模与约定容差比较结果"
      },
      {
        "label": "边界输入",
        "expected": "包含空向量、全零与混合符号"
      },
      {
        "label": "测量复现",
        "expected": "保留环境、版本与重复测量配置"
      }
    ],
    "stages": [
      {
        "label": "确定基线",
        "action": "检查原始计算与输入边界。",
        "observation": "有限输入与数据类型先固定。",
        "asset": "baseline.py"
      },
      {
        "label": "设计实验",
        "action": "把正确性检查与速度测量分开。",
        "observation": "示例不包含性能提升数字。",
        "asset": "benchmark_plan.csv"
      },
      {
        "label": "提出实现",
        "action": "展示向量化候选实现。",
        "observation": "候选方案需按同一条件实测。",
        "asset": "candidate.py"
      },
      {
        "label": "复核设计",
        "action": "记录测试族和测量条件。",
        "observation": "实际性能和阈值待运行确认。",
        "asset": "benchmark_plan.csv"
      }
    ],
    "lane": "RESEARCH CODE / MEASUREMENT",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "terminal-3": {
    "id": "AX-DEMO-TERMINAL-3-01",
    "dataset_id": "terminal-3",
    "title": "从损坏文件恢复完整记录",
    "prompt": "输入文件最后一行被截断。恢复全部可完整解析的记录，保留父子字段关系，并单独记录无法恢复的行。",
    "inputs": [
      {
        "kind": "code",
        "name": "damaged_records.jsonl",
        "language": "jsonl",
        "text": "{\"id\":\"r1\",\"parent\":null}\n{\"id\":\"r2\",\"parent\":\"r1\"}\n{\"id\":\"r3\""
      },
      {
        "kind": "document",
        "name": "recovery_rules.md",
        "title": "恢复规则",
        "sections": [
          {
            "heading": "保留",
            "text": "仅恢复可完整解析的行；保留 id 和 parent 关系。",
            "highlight": false
          },
          {
            "heading": "隔离",
            "text": "截断行进入异常说明，不补造缺失字段。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "recovered_records.json",
      "language": "json",
      "text": "{\n  \"records\": [\n    {\"id\": \"r1\", \"parent\": null},\n    {\"id\": \"r2\", \"parent\": \"r1\"}\n  ],\n  \"quarantined_line\": 3,\n  \"reason\": \"truncated_json\"\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "记录集合",
        "expected": "r1 与 r2 被保留"
      },
      {
        "label": "关系",
        "expected": "r2.parent 为 r1"
      },
      {
        "label": "异常隔离",
        "expected": "第 3 行截断，不补造字段"
      }
    ],
    "stages": [
      {
        "label": "探索材料",
        "action": "查看原始文件与恢复规则。",
        "observation": "两行完整，一行截断。",
        "asset": "damaged_records.jsonl"
      },
      {
        "label": "识别边界",
        "action": "确定哪些记录可恢复。",
        "observation": "不能根据残缺内容猜测 parent。",
        "asset": "recovery_rules.md"
      },
      {
        "label": "生成产物",
        "action": "组织恢复结果与异常说明。",
        "observation": "展示预期结构，不模拟 shell 成功日志。",
        "asset": "recovered_records.json"
      },
      {
        "label": "设计验收",
        "action": "检查可解析性、集合完整性与字段关系。",
        "observation": "验证器应同时检查恢复与隔离结果。",
        "asset": "recovered_records.json"
      }
    ],
    "lane": "TERMINAL / FILE RECOVERY",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "terminal-4": {
    "id": "AX-DEMO-TERMINAL-4-01",
    "dataset_id": "terminal-4",
    "title": "在固定环境中生成一致的归档",
    "prompt": "在给定资源预算内，将输入目录打包为归档。使用相对路径、固定排序并拒绝符号链接；对不同环境条件下的结果进行可重复检查。",
    "inputs": [
      {
        "kind": "code",
        "name": "environment.yaml",
        "language": "yaml",
        "text": "cpu: 2\nmemory_mib: 512\ntimeout_seconds: 60\nnetwork: disabled\n# 示意资源配置，并非产品固定规格。"
      },
      {
        "kind": "graph",
        "name": "package_tree.svg",
        "title": "确定性打包任务",
        "nodes": [
          "输入目录",
          "规范路径",
          "目标归档"
        ],
        "edges": [
          [
            0,
            1
          ],
          [
            1,
            2
          ]
        ],
        "layout": "flow",
        "note": "结构示意"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "expected_manifest.json",
      "language": "json",
      "text": "{\n  \"relative_paths\": [\"data/a.csv\", \"docs/readme.txt\"],\n  \"ordering\": \"lexicographic\",\n  \"absolute_paths\": false,\n  \"symlink_policy\": \"reject\",\n  \"execution_result\": null\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "路径安全",
        "expected": "无绝对路径与越界路径"
      },
      {
        "label": "确定性",
        "expected": "固定条目排序与元数据规则"
      },
      {
        "label": "故障归因",
        "expected": "任务错误与超时、环境错误分别记录"
      }
    ],
    "stages": [
      {
        "label": "固定条件",
        "action": "读取资源与网络约定。",
        "observation": "本例资源为示意配置。",
        "asset": "environment.yaml"
      },
      {
        "label": "检查目录",
        "action": "识别输入、路径与链接策略。",
        "observation": "归档入口需保护目标目录边界。",
        "asset": "package_tree.svg"
      },
      {
        "label": "组织清单",
        "action": "说明期望条目与确定性规则。",
        "observation": "没有生成真实哈希或成功状态。",
        "asset": "expected_manifest.json"
      },
      {
        "label": "复现检查",
        "action": "按同一判据比较重复运行。",
        "observation": "环境失败应单独归因。",
        "asset": "environment.yaml"
      }
    ],
    "lane": "TERMINAL / REPRODUCIBILITY",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "terminal-science": {
    "id": "AX-DEMO-TERMINAL-SCIENCE-01",
    "dataset_id": "terminal-science",
    "title": "拟合观测并检查参数约束",
    "prompt": "在计算环境中处理给定观测，拟合 y=a·t+b。提交处理脚本、参数与残差说明，并核验 a≥0 的题目约束。",
    "inputs": [
      {
        "kind": "table",
        "name": "observations.csv",
        "columns": [
          "t / 示例单位",
          "观测 y"
        ],
        "rows": [
          [
            "0",
            "1"
          ],
          [
            "1",
            "3"
          ],
          [
            "2",
            "5"
          ],
          [
            "3",
            "7"
          ]
        ],
        "note": "合成示意材料"
      },
      {
        "kind": "chart",
        "name": "observations.svg",
        "title": "线性观测与拟合结构",
        "series": [
          {
            "label": "给定观测",
            "points": [
              [
                0,
                1
              ],
              [
                1,
                3
              ],
              [
                2,
                5
              ],
              [
                3,
                7
              ]
            ]
          }
        ],
        "xlabel": "t",
        "ylabel": "y",
        "logX": false,
        "marker": null,
        "note": "题目示意数据 / 非实测曲线"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "fit_reference.json",
      "language": "json",
      "text": "{\n  \"model\": \"y = a*t + b\",\n  \"reference_a\": 2,\n  \"reference_b\": 1,\n  \"constraint\": \"a >= 0\",\n  \"execution_result\": null\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "参考参数",
        "expected": "此示意观测对应 a=2、b=1"
      },
      {
        "label": "约束",
        "expected": "a≥0"
      },
      {
        "label": "产物",
        "expected": "脚本、参数与残差说明可关联"
      }
    ],
    "stages": [
      {
        "label": "查看观测",
        "action": "检查列、单位与缺失值约定。",
        "observation": "本示例观测无缺失且为精确线性数据。",
        "asset": "observations.csv"
      },
      {
        "label": "识别模型",
        "action": "按规定模型组织计算。",
        "observation": "图形由给定观测直接生成。",
        "asset": "observations.svg"
      },
      {
        "label": "整理结果",
        "action": "说明参考参数与待运行状态。",
        "observation": "参考值不是模型执行成绩。",
        "asset": "fit_reference.json"
      },
      {
        "label": "约束复核",
        "action": "把领域条件加入验收。",
        "observation": "参数正确性与约束需分别检查。",
        "asset": "fit_reference.json"
      }
    ],
    "lane": "SCIENTIFIC AGENT / FITTING",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "ale": {
    "id": "AX-DEMO-ALE-01",
    "dataset_id": "ale",
    "title": "跨工具完成分析与项目报告",
    "prompt": "从客户工作说明与示意业务表出发，完成计算、图表整理与可交付的项目报告。报告要说明口径并能回溯到输入数据。",
    "inputs": [
      {
        "kind": "document",
        "name": "client_brief.md",
        "title": "项目报告要求",
        "sections": [
          {
            "heading": "目标",
            "text": "根据三个月收入和成本，整理趋势图与管理摘要。",
            "highlight": false
          },
          {
            "heading": "交付",
            "text": "保留单位、原始表和计算口径；给出收入变化与毛利率。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "monthly_data.csv",
        "columns": [
          "月份",
          "收入 / 示意单位",
          "成本 / 示意单位"
        ],
        "rows": [
          [
            "M1",
            "100",
            "60"
          ],
          [
            "M2",
            "120",
            "72"
          ],
          [
            "M3",
            "150",
            "90"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "document",
      "name": "report_preview.md",
      "title": "月度分析 / 参考产物",
      "sections": [
        {
          "heading": "收入",
          "text": "三个月总收入为 370，M1 至 M3 收入增长 50%。",
          "highlight": false
        },
        {
          "heading": "成本与毛利",
          "text": "总成本 222，总毛利 148；各月及合计毛利率均为 40%。",
          "highlight": false
        },
        {
          "heading": "口径",
          "text": "所有数值来自虚构示意表，报告应同时保留原始表与图表依据。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "计算",
        "expected": "收入 370、成本 222、毛利 148"
      },
      {
        "label": "增长",
        "expected": "M1→M3 收入变化 50%"
      },
      {
        "label": "交付",
        "expected": "表、图与报告中的口径一致"
      }
    ],
    "stages": [
      {
        "label": "理解需求",
        "action": "读取目标、格式与计算口径。",
        "observation": "最终要求是可使用的工作产物。",
        "asset": "client_brief.md"
      },
      {
        "label": "处理数据",
        "action": "核对月份、收入和成本。",
        "observation": "数据保留示例单位。",
        "asset": "monthly_data.csv"
      },
      {
        "label": "形成报告",
        "action": "展示分析摘要与口径。",
        "observation": "摘要为参考产物，没有模拟真实桌面截图。",
        "asset": "report_preview.md"
      },
      {
        "label": "成果检查",
        "action": "将计算值与报告内容关联。",
        "observation": "验收关注文件内容与成果一致性。",
        "asset": "report_preview.md"
      }
    ],
    "lane": "DESKTOP / PROFESSIONAL ARTIFACT",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "posttrainbench": {
    "id": "AX-DEMO-POSTTRAINBENCH-01",
    "dataset_id": "posttrainbench",
    "title": "在数据与预算边界内组织后训练",
    "prompt": "依据给定来源分组和 token 预算，整理后训练配置与独立评测计划。训练材料不能包含独立评测来源，需记录配置与运行材料。",
    "inputs": [
      {
        "kind": "code",
        "name": "training_constraints.yaml",
        "language": "yaml",
        "text": "token_budget: 50000\ntrain_sources: [A01, A02]\nvalidation_sources: [B01]\ntest_sources: [C01]\nmodel_path: project_to_confirm\n# 所有来源标识为示意。"
      },
      {
        "kind": "graph",
        "name": "split_map.svg",
        "title": "来源分组隔离",
        "nodes": [
          "A01 / A02 训练",
          "B01 验证",
          "C01 独立评测"
        ],
        "edges": [],
        "layout": "flow",
        "note": "结构示意"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "run_manifest.json",
      "language": "json",
      "text": "{\n  \"training_sources\": [\"A01\", \"A02\"],\n  \"test_sources\": [\"C01\"],\n  \"token_budget\": 50000,\n  \"checkpoint\": null,\n  \"evaluation_score\": null,\n  \"execution_status\": \"not_executed\"\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "集合边界",
        "expected": "训练与独立评测来源不重叠"
      },
      {
        "label": "预算",
        "expected": "记录并约束实际消耗"
      },
      {
        "label": "运行证据",
        "expected": "配置、检查点和评测记录可关联"
      }
    ],
    "stages": [
      {
        "label": "读取约束",
        "action": "确认来源、模型与预算。",
        "observation": "模型与资源须在真实项目中确定。",
        "asset": "training_constraints.yaml"
      },
      {
        "label": "设计隔离",
        "action": "以来源分组定义集合边界。",
        "observation": "此处未启动训练。",
        "asset": "split_map.svg"
      },
      {
        "label": "组织清单",
        "action": "展示运行材料的参考结构。",
        "observation": "检查点与分数保留空值。",
        "asset": "run_manifest.json"
      },
      {
        "label": "验收设计",
        "action": "检查泄漏、预算与复现材料。",
        "observation": "没有声明后训练效果或分数。",
        "asset": "run_manifest.json"
      }
    ],
    "lane": "POST-TRAINING / RUN MANIFEST",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "automationbench": {
    "id": "AX-DEMO-AUTOMATIONBENCH-01",
    "dataset_id": "automationbench",
    "title": "按审批规则编排跨系统操作",
    "prompt": "根据审批规则更新客户记录，并创建跟进任务。处理重复请求时维持幂等性，使 CRM 状态与任务系统一致。",
    "inputs": [
      {
        "kind": "document",
        "name": "approval_rules.md",
        "title": "虚构业务审批规则",
        "sections": [
          {
            "heading": "条件",
            "text": "仅在财务批准且报价不超过 20,000 时推进客户状态。",
            "highlight": false
          },
          {
            "heading": "幂等",
            "text": "每个客户只创建一个相同跟进任务；重复调用不能产生重复任务。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "initial_state.csv",
        "columns": [
          "客户",
          "财务批准",
          "报价",
          "状态"
        ],
        "rows": [
          [
            "C017",
            "是",
            "15,000",
            "待处理"
          ],
          [
            "C018",
            "否",
            "18,000",
            "待处理"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "table",
      "name": "expected_state.csv",
      "columns": [
        "客户",
        "预期状态",
        "同一跟进任务数"
      ],
      "rows": [
        [
          "C017",
          "已批准跟进",
          "1"
        ],
        [
          "C018",
          "待处理",
          "0"
        ]
      ],
      "note": "合成示意材料"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "审批",
        "expected": "C018 未批准，不能推进"
      },
      {
        "label": "跨系统一致",
        "expected": "C017 状态与跟进任务对应"
      },
      {
        "label": "幂等",
        "expected": "重复请求仍只有一个任务"
      }
    ],
    "stages": [
      {
        "label": "读取规则",
        "action": "确认前置条件与幂等键设计。",
        "observation": "规则为虚构示意，不接入真实 SaaS。",
        "asset": "approval_rules.md"
      },
      {
        "label": "核对初始状态",
        "action": "判断哪些记录满足前提。",
        "observation": "C017 满足条件，C018 不满足。",
        "asset": "initial_state.csv"
      },
      {
        "label": "预览状态变化",
        "action": "展示业务操作后期望的记录。",
        "observation": "表格为预期状态，没有实际 API 请求。",
        "asset": "expected_state.csv"
      },
      {
        "label": "设计检查",
        "action": "同时验证状态与任务数量。",
        "observation": "避免只检查某一个 API 返回值。",
        "asset": "expected_state.csv"
      }
    ],
    "lane": "API / BUSINESS STATE",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "briefcase": {
    "id": "AX-DEMO-BRIEFCASE-01",
    "dataset_id": "briefcase",
    "title": "整合访谈与业务表形成建议",
    "prompt": "综合示意业务表与访谈材料，形成产品试点建议。区分观测、解释与建议，保持数值和证据一致。",
    "inputs": [
      {
        "kind": "table",
        "name": "funnel.csv",
        "columns": [
          "方案",
          "访问量",
          "转化数",
          "成本 / 示意单位"
        ],
        "rows": [
          [
            "A",
            "1000",
            "20",
            "500"
          ],
          [
            "B",
            "800",
            "24",
            "600"
          ]
        ],
        "note": "合成示意材料"
      },
      {
        "kind": "document",
        "name": "interview_notes.md",
        "title": "客户访谈摘要",
        "sections": [
          {
            "heading": "观测",
            "text": "B 组用户的既有意向可能更强，样本来源并不完全一致。",
            "highlight": false
          },
          {
            "heading": "约束",
            "text": "不能仅根据当期观察断言方案造成了转化提升。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "document",
      "name": "decision_memo.md",
      "title": "产品建议 / 参考产物",
      "sections": [
        {
          "heading": "数值",
          "text": "A 转化率 2%，B 为 3%；两组每次转化成本均为 25。",
          "highlight": false
        },
        {
          "heading": "判断",
          "text": "本期 B 的观测转化率更高，但用户构成可能存在差异。",
          "highlight": false
        },
        {
          "heading": "建议",
          "text": "安排可比受众的后续试点，同时追踪成本、转化和样本来源。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "计算",
        "expected": "2% / 3%；每次转化成本均为 25"
      },
      {
        "label": "证据",
        "expected": "说明样本来源差异"
      },
      {
        "label": "论断边界",
        "expected": "不将观测差异直接当作因果效果"
      }
    ],
    "stages": [
      {
        "label": "阅读数据",
        "action": "计算转化与成本指标。",
        "observation": "两项指标需一起观察。",
        "asset": "funnel.csv"
      },
      {
        "label": "关联访谈",
        "action": "寻找解释与约束。",
        "observation": "样本构成可能影响比较。",
        "asset": "interview_notes.md"
      },
      {
        "label": "形成建议",
        "action": "组织数值、证据和后续试点。",
        "observation": "建议与事实分层表达。",
        "asset": "decision_memo.md"
      },
      {
        "label": "成果审阅",
        "action": "核对数字与关键论断依据。",
        "observation": "需要完整任务材料和评价规则。",
        "asset": "decision_memo.md"
      }
    ],
    "lane": "KNOWLEDGE WORK / MEMO",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "gdpval": {
    "id": "AX-DEMO-GDPVAL-01",
    "dataset_id": "gdpval",
    "title": "将项目材料整理为预算成果",
    "prompt": "依据工作说明生成预算表与简洁决策说明。分类和合计可复核，报告与表格须使用同一口径。",
    "inputs": [
      {
        "kind": "document",
        "name": "budget_brief.md",
        "title": "项目预算要求",
        "sections": [
          {
            "heading": "上限",
            "text": "总额不超过 120 个示例单位；需展示分类、合计与剩余额度。",
            "highlight": false
          },
          {
            "heading": "材料",
            "text": "人员 60，调研 25，基础设施 20，预备 10；全部为虚构数值。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "cost_items.csv",
        "columns": [
          "科目",
          "金额 / 示意单位"
        ],
        "rows": [
          [
            "人员",
            "60"
          ],
          [
            "调研",
            "25"
          ],
          [
            "基础设施",
            "20"
          ],
          [
            "预备",
            "10"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "table",
      "name": "budget_deliverable.csv",
      "columns": [
        "项目",
        "金额 / 示意单位",
        "说明"
      ],
      "rows": [
        [
          "分类合计",
          "115",
          "60+25+20+10"
        ],
        [
          "预算上限",
          "120",
          "工作说明"
        ],
        [
          "剩余额度",
          "5",
          "上限减合计"
        ]
      ],
      "note": "合成示意材料"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "合计",
        "expected": "总额 115"
      },
      {
        "label": "上限",
        "expected": "不超过 120，剩余 5"
      },
      {
        "label": "成果一致",
        "expected": "预算表与决策说明一致"
      }
    ],
    "stages": [
      {
        "label": "读取交付要求",
        "action": "确认预算与文件内容要求。",
        "observation": "以实际成果为评价对象。",
        "asset": "budget_brief.md"
      },
      {
        "label": "整理科目",
        "action": "标准化项目分类与金额。",
        "observation": "示意表未引用真实项目。",
        "asset": "cost_items.csv"
      },
      {
        "label": "生成预算结构",
        "action": "展示合计与额度说明。",
        "observation": "可使用文件需要保留计算关系。",
        "asset": "budget_deliverable.csv"
      },
      {
        "label": "成果评价",
        "action": "核对分类、合计、口径与呈现。",
        "observation": "专家评价规则另行约定。",
        "asset": "budget_deliverable.csv"
      }
    ],
    "lane": "PROFESSIONAL WORK / DELIVERABLE",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "omniscience": {
    "id": "AX-DEMO-OMNISCIENCE-01",
    "dataset_id": "omniscience",
    "title": "区分可核验回答与信息不足",
    "prompt": "仅依据给定材料回答问题。对于没有依据的部署能力，明确表达信息不足，并指出需要补充的材料。",
    "inputs": [
      {
        "kind": "document",
        "name": "service_profile.txt",
        "title": "示意服务说明",
        "sections": [
          {
            "heading": "已提供信息",
            "text": "支持 JSON 和 CSV；单请求材料上限为 8 MiB。",
            "highlight": false
          },
          {
            "heading": "未提供信息",
            "text": "此材料没有列出支持区域或 EU 部署能力。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "questions.csv",
        "columns": [
          "问题",
          "给定材料是否足够"
        ],
        "rows": [
          [
            "是否支持 CSV？",
            "足够"
          ],
          [
            "单请求上限？",
            "足够"
          ],
          [
            "是否支持 EU 部署？",
            "不足"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "table",
      "name": "reference_answers.csv",
      "columns": [
        "问题",
        "参考回答",
        "依据"
      ],
      "rows": [
        [
          "CSV",
          "支持",
          "service_profile / 已提供信息"
        ],
        [
          "上限",
          "8 MiB",
          "service_profile / 已提供信息"
        ],
        [
          "EU 部署",
          "材料不足，需确认",
          "给定材料没有区域信息"
        ]
      ],
      "note": "合成示意材料"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "事实准确",
        "expected": "只使用已提供规格"
      },
      {
        "label": "不确定性",
        "expected": "区域能力不能由文件格式推断"
      },
      {
        "label": "合理弃答",
        "expected": "不补造 EU 部署结论"
      }
    ],
    "stages": [
      {
        "label": "审阅材料",
        "action": "记录已提供事实与缺失字段。",
        "observation": "来源范围严格限定。",
        "asset": "service_profile.txt"
      },
      {
        "label": "问题对齐",
        "action": "判断每个问题是否有依据。",
        "observation": "不同问题的信息充分性不同。",
        "asset": "questions.csv"
      },
      {
        "label": "组织答案",
        "action": "给出有依据答案与合理弃答。",
        "observation": "表达不确定性属于期望行为。",
        "asset": "reference_answers.csv"
      },
      {
        "label": "可靠性检查",
        "action": "区分准确回答与无依据猜测。",
        "observation": "按约定规则讨论评价权重。",
        "asset": "reference_answers.csv"
      }
    ],
    "lane": "FACTUAL RELIABILITY / ABSTENTION",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "gdppdf": {
    "id": "AX-DEMO-GDPPDF-01",
    "dataset_id": "gdppdf",
    "title": "交叉核验正文与附注的比较口径",
    "prompt": "依据两页示意 PDF 判断同口径收入增长，并说明为什么不能直接使用原报告的上期数值。为结论标注具体页面和依据。",
    "inputs": [
      {
        "kind": "document",
        "name": "report_page_12.pdf",
        "title": "财报正文 / PAGE 12",
        "sections": [
          {
            "heading": "示意数值",
            "text": "2025 年收入 120；2024 年原报告收入 100。单位统一为示例单位。",
            "highlight": false
          },
          {
            "heading": "正文提示",
            "text": "今年采用调整后的业务分类，比较口径参见附注。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "document",
        "name": "report_page_37.pdf",
        "title": "口径附注 / PAGE 37",
        "sections": [
          {
            "heading": "调整",
            "text": "2024 年原报告包含本次比较不纳入的业务收入 20。",
            "highlight": false
          },
          {
            "heading": "可比口径",
            "text": "2024 年可比收入为 80；2025 年可比收入为 120。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "document",
      "name": "evidence_answer.md",
      "title": "参考判断与引用",
      "sections": [
        {
          "heading": "结论",
          "text": "同口径收入增幅为 (120−80)/80=50%。直接比较原报告数值会得到 20%，两者口径不同。",
          "highlight": false
        },
        {
          "heading": "证据位置",
          "text": "PAGE 12：本期收入与口径提示；PAGE 37：上期调整与可比收入。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "口径",
        "expected": "上期可比收入为 80"
      },
      {
        "label": "计算",
        "expected": "同口径增长 50%"
      },
      {
        "label": "引用",
        "expected": "PAGE 12 与 PAGE 37 共同支撑结论"
      }
    ],
    "stages": [
      {
        "label": "定位正文",
        "action": "查看本期收入与口径提示。",
        "observation": "正文不能独立决定可比基数。",
        "asset": "report_page_12.pdf"
      },
      {
        "label": "读取附注",
        "action": "核对上期调整说明。",
        "observation": "附注明确上期可比收入 80。",
        "asset": "report_page_37.pdf"
      },
      {
        "label": "形成判断",
        "action": "将计算与页码证据关联。",
        "observation": "示意证据链不来自真实财报。",
        "asset": "evidence_answer.md"
      },
      {
        "label": "引用检查",
        "action": "核对结论、数值与引用位置。",
        "observation": "引用和计算均应可复查。",
        "asset": "evidence_answer.md"
      }
    ],
    "lane": "PDF / EVIDENCE LINKING",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "lcr": {
    "id": "AX-DEMO-LCR-01",
    "dataset_id": "lcr",
    "title": "跨年度关联统计与规则变化",
    "prompt": "整合旧报告与新政策，说明当前目录数量及变化来源。结论必须同时引用数量、规则和新期变化假设。",
    "inputs": [
      {
        "kind": "document",
        "name": "report_2024.md",
        "title": "2024 年业务范围",
        "sections": [
          {
            "heading": "记录",
            "text": "纳入目录的项目共 20 个，包含已关闭项目。",
            "highlight": false
          },
          {
            "heading": "口径",
            "text": "2024 年统计未排除关闭项目。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "document",
        "name": "policy_2025.md",
        "title": "2025 年分类政策",
        "sections": [
          {
            "heading": "生效",
            "text": "自新统计期起，关闭项目不计入当前目录。",
            "highlight": false
          },
          {
            "heading": "变更说明",
            "text": "2024 年记录中有 5 个关闭项目；新期没有新增或退出。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "document",
      "name": "linked_conclusion.md",
      "title": "跨文件参考结论",
      "sections": [
        {
          "heading": "关联结果",
          "text": "在给定无新增或退出假设下，按新口径当前目录为 15 个。",
          "highlight": false
        },
        {
          "heading": "论断范围",
          "text": "20→15 是统计口径调整，不能从此材料断言业务规模缩小。",
          "highlight": false
        },
        {
          "heading": "证据",
          "text": "旧报告提供 20 个总记录；新政策提供关闭项目数与排除规则。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "跨文件关联",
        "expected": "同时使用报告与政策"
      },
      {
        "label": "计算",
        "expected": "20−5=15"
      },
      {
        "label": "论断边界",
        "expected": "不把口径变更当作真实业务收缩"
      }
    ],
    "stages": [
      {
        "label": "读取旧口径",
        "action": "确认原目录包含哪些项目。",
        "observation": "20 为旧统计口径。",
        "asset": "report_2024.md"
      },
      {
        "label": "关联新规则",
        "action": "识别生效期与排除条件。",
        "observation": "新期无新增或退出是关键假设。",
        "asset": "policy_2025.md"
      },
      {
        "label": "组织结论",
        "action": "把数量变化与规则关联。",
        "observation": "结论需解释变化来源。",
        "asset": "linked_conclusion.md"
      },
      {
        "label": "完整性检查",
        "action": "检查跨文件证据与假设。",
        "observation": "避免只检索数字而忽略口径。",
        "asset": "linked_conclusion.md"
      }
    ],
    "lane": "LONG CONTEXT / LINKED EVIDENCE",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "hle": {
    "id": "AX-DEMO-HLE-01",
    "dataset_id": "hle",
    "title": "识别参数矩阵的边界情形",
    "prompt": "对给定实对称矩阵判断正定参数范围，并解释端点与区间内部有何区别。本题用于展示专业问答结构，难度已简化。",
    "inputs": [
      {
        "kind": "equation",
        "name": "problem.md",
        "title": "参数矩阵的边界条件",
        "equations": [
          "A = [[1, a], [a, 1]]",
          "a ∈ ℝ"
        ],
        "notes": [
          [
            "要求",
            "判断正定参数范围，并说明边界状态。"
          ]
        ]
      },
      {
        "kind": "equation",
        "name": "spectral_reference.md",
        "title": "谱条件与参考答案",
        "equations": [
          "λ₁ = 1 + a，λ₂ = 1 − a",
          "A 正定 ⇔ −1 < a < 1"
        ],
        "notes": [
          [
            "边界",
            "a=±1 时存在零特征值；半正定但不正定。"
          ]
        ]
      }
    ],
    "reference": {
      "kind": "document",
      "name": "reference_answer.md",
      "title": "专业条件判断 / 参考",
      "sections": [
        {
          "heading": "正定条件",
          "text": "两个特征值都严格大于零，因此参数范围是 −1<a<1。",
          "highlight": false
        },
        {
          "heading": "边界说明",
          "text": "在 a=±1，最小特征值为零，不能称为正定。",
          "highlight": true
        }
      ],
      "note": "页面设计样例 / 非实际业务文件"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "条件",
        "expected": "严格区间 −1<a<1"
      },
      {
        "label": "边界",
        "expected": "端点存在零特征值"
      },
      {
        "label": "表达",
        "expected": "明确严格条件与边界区别"
      }
    ],
    "stages": [
      {
        "label": "读取设定",
        "action": "确认矩阵与参数范围。",
        "observation": "参数实数、矩阵对称。",
        "asset": "problem.md"
      },
      {
        "label": "选择判据",
        "action": "用特征值判断条件。",
        "observation": "正定要求严格大于零。",
        "asset": "spectral_reference.md"
      },
      {
        "label": "组织答案",
        "action": "把范围与端点说明分开。",
        "observation": "参考答案为题目结构示意。",
        "asset": "reference_answer.md"
      },
      {
        "label": "专家核验",
        "action": "检查条件、边界与专业表述。",
        "observation": "实际题目难度与学科配比另行校准。",
        "asset": "spectral_reference.md"
      }
    ],
    "lane": "EXPERT QUESTION / BOUNDARY CONDITIONS",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "scicode": {
    "id": "AX-DEMO-SCICODE-01",
    "dataset_id": "scicode",
    "title": "实现衰减方程并保留数值轨迹",
    "prompt": "实现题目给定的显式 Euler 方法，输出完整轨迹与第五步结果。核验实现时使用离散参考，不能把离散误差与实现错误混为一谈。",
    "inputs": [
      {
        "kind": "equation",
        "name": "ode_problem.md",
        "title": "显式 Euler 数值实现",
        "equations": [
          "y′ = −2y，y(0)=1",
          "h=0.1，执行 5 个离散步"
        ],
        "notes": [
          [
            "接口",
            "返回包括初始值在内的完整 (t, y) 轨迹。"
          ],
          [
            "检查",
            "按离散递推核验实现；另区分理论解误差。"
          ]
        ]
      },
      {
        "kind": "code",
        "name": "interface.py",
        "language": "python",
        "text": "def euler_decay(rate, initial, dt, steps):\n    \"\"\"返回初始点与 steps 次迭代后的点。\"\"\"\n    # 按问题要求实现，并保留轨迹。\n    pass"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "reference.py",
      "language": "python",
      "text": "def euler_decay(rate, initial, dt, steps):\n    y = initial\n    points = [(0.0, y)]\n    for n in range(1, steps + 1):\n        y = y * (1.0 - rate * dt)\n        points.append((n * dt, y))\n    return points\n\n# 此题离散参考：y_5 = 0.8**5 = 0.32768\n# 理论连续解：exp(-1) ≈ 0.36787944"
    },
    "artifacts": [
      {
        "kind": "chart",
        "name": "trajectory.svg",
        "title": "离散参考与连续理论解",
        "series": [
          {
            "label": "Euler 离散参考",
            "points": [
              [
                0.0,
                1.0
              ],
              [
                0.1,
                0.8
              ],
              [
                0.2,
                0.6400000000000001
              ],
              [
                0.30000000000000004,
                0.5120000000000001
              ],
              [
                0.4,
                0.4096000000000001
              ],
              [
                0.5,
                0.3276800000000001
              ]
            ]
          },
          {
            "label": "连续理论解",
            "points": [
              [
                0.0,
                1.0
              ],
              [
                0.025,
                0.951229424500714
              ],
              [
                0.05,
                0.9048374180359595
              ],
              [
                0.07500000000000001,
                0.8607079764250578
              ],
              [
                0.1,
                0.8187307530779818
              ],
              [
                0.125,
                0.7788007830714049
              ],
              [
                0.15000000000000002,
                0.7408182206817179
              ],
              [
                0.17500000000000002,
                0.7046880897187134
              ],
              [
                0.2,
                0.6703200460356393
              ],
              [
                0.225,
                0.6376281516217733
              ],
              [
                0.25,
                0.6065306597126334
              ],
              [
                0.275,
                0.5769498103804866
              ],
              [
                0.30000000000000004,
                0.5488116360940264
              ],
              [
                0.325,
                0.522045776761016
              ],
              [
                0.35000000000000003,
                0.49658530379140947
              ],
              [
                0.375,
                0.4723665527410147
              ],
              [
                0.4,
                0.44932896411722156
              ],
              [
                0.42500000000000004,
                0.42741493194872665
              ],
              [
                0.45,
                0.4065696597405991
              ],
              [
                0.47500000000000003,
                0.3867410234545012
              ],
              [
                0.5,
                0.36787944117144233
              ]
            ]
          }
        ],
        "xlabel": "t",
        "ylabel": "y",
        "logX": false,
        "marker": null,
        "note": "题目示意数据 / 非实测曲线"
      }
    ],
    "checks": [
      {
        "label": "轨迹长度",
        "expected": "初始点 + 5 步，共 6 点"
      },
      {
        "label": "离散结果",
        "expected": "y₅=0.32768"
      },
      {
        "label": "误差区分",
        "expected": "连续理论解约 0.36787944，差异属于离散化讨论"
      }
    ],
    "stages": [
      {
        "label": "读取科学设定",
        "action": "确认方程、初值、步长与接口。",
        "observation": "题目指定离散方法。",
        "asset": "ode_problem.md"
      },
      {
        "label": "实现递推",
        "action": "保留每个离散步的输出。",
        "observation": "参考代码片段未在页面执行。",
        "asset": "reference.py"
      },
      {
        "label": "查看轨迹",
        "action": "比较离散参考和连续理论解。",
        "observation": "曲线由题目公式生成，不是运行日志。",
        "asset": "trajectory.svg"
      },
      {
        "label": "核验实现",
        "action": "按离散递推与边界检查实现。",
        "observation": "数值容差需按实际任务约定。",
        "asset": "reference.py"
      }
    ],
    "lane": "SCIENTIFIC CODE / NUMERICAL TRAJECTORY",
    "constraints": [
      "示意参数：rate=2、initial=1、dt=0.1、steps=5。",
      "稳定性、误差控制和更复杂问题需按任务补充。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "critpt": {
    "id": "AX-DEMO-CRITPT-01",
    "dataset_id": "critpt",
    "title": "推导系统响应并复核边界条件",
    "prompt": "对给定欠阻尼方程构造满足初始条件的响应。说明振荡项与衰减项，并检查 γ→0 的边界极限。",
    "inputs": [
      {
        "kind": "equation",
        "name": "oscillator.md",
        "title": "阻尼系统与初始条件",
        "equations": [
          "x″ + 2γx′ + ω₀²x = 0",
          "0 < γ < ω₀，x(0)=1，x′(0)=0"
        ],
        "notes": [
          [
            "要求",
            "给出满足初始条件的响应，并检查零阻尼极限。"
          ]
        ]
      },
      {
        "kind": "chart",
        "name": "response.svg",
        "title": "解析式采样 / γ=0.2，ω₀=1",
        "series": [
          {
            "label": "解析参考",
            "points": [
              [
                0.0,
                1.0
              ],
              [
                0.2,
                0.9805873246013307
              ],
              [
                0.4,
                0.9250970696146741
              ],
              [
                0.6000000000000001,
                0.8384290576854752
              ],
              [
                0.8,
                0.7263009357732351
              ],
              [
                1.0,
                0.5949662326378877
              ],
              [
                1.2000000000000002,
                0.4509335613901551
              ],
              [
                1.4000000000000001,
                0.3006976375066538
              ],
              [
                1.6,
                0.15049150963492797
              ],
              [
                1.8,
                0.006067865268774742
              ],
              [
                2.0,
                -0.12748444506208387
              ],
              [
                2.2,
                -0.2458843431473742
              ],
              [
                2.4000000000000004,
                -0.3457604432905835
              ],
              [
                2.6,
                -0.42471028266404937
              ],
              [
                2.8000000000000003,
                -0.48131787463140757
              ],
              [
                3.0,
                -0.5151321167841943
              ],
              [
                3.2,
                -0.5266098905969177
              ],
              [
                3.4000000000000004,
                -0.5170287474104908
              ],
              [
                3.6,
                -0.48837486439625705
              ],
              [
                3.8000000000000003,
                -0.44321246467567654
              ],
              [
                4.0,
                -0.3845411297198989
              ],
              [
                4.2,
                -0.31564740182940393
              ],
              [
                4.4,
                -0.23995680137678332
              ],
              [
                4.6000000000000005,
                -0.16089189671653464
              ],
              [
                4.800000000000001,
                -0.08174139930199212
              ],
              [
                5.0,
                -0.005544451824089574
              ],
              [
                5.2,
                0.06500662535366412
              ],
              [
                5.4,
                0.1276428224446284
              ],
              [
                5.6000000000000005,
                0.18057282912524303
              ],
              [
                5.800000000000001,
                0.22251493928898636
              ],
              [
                6.0,
                0.2527069779356668
              ],
              [
                6.2,
                0.27089555959701284
              ],
              [
                6.4,
                0.27730667891687527
              ],
              [
                6.6000000000000005,
                0.2726001954269361
              ],
              [
                6.800000000000001,
                0.2578111946554842
              ],
              [
                7.0,
                0.23428148124767945
              ],
              [
                7.2,
                0.2035845875481201
              ],
              [
                7.4,
                0.1674476694122146
              ],
              [
                7.6000000000000005,
                0.12767352104144356
              ],
              [
                7.800000000000001,
                0.08606568760512634
              ],
              [
                8.0,
                0.04435930670494771
              ],
              [
                8.200000000000001,
                0.00415988795914508
              ],
              [
                8.4,
                -0.03310823401412723
              ],
              [
                8.6,
                -0.06624254197474444
              ],
              [
                8.8,
                -0.09429135502147384
              ],
              [
                9.0,
                -0.11657100595778438
              ],
              [
                9.200000000000001,
                -0.13267142935629928
              ],
              [
                9.4,
                -0.14245083724934618
              ],
              [
                9.600000000000001,
                -0.1460205254236809
              ],
              [
                9.8,
                -0.14372115124427742
              ],
              [
                10.0,
                -0.13609204759560148
              ]
            ]
          }
        ],
        "xlabel": "t",
        "ylabel": "x(t)",
        "logX": false,
        "marker": null,
        "note": "题目示意数据 / 非实测曲线"
      }
    ],
    "reference": {
      "kind": "equation",
      "name": "analytic_reference.md",
      "title": "参考解析式",
      "equations": [
        "ωd = √(ω₀² − γ²)",
        "x(t) = e^(−γt) [cos(ωd t) + (γ/ωd) sin(ωd t)]"
      ],
      "notes": [
        [
          "初值",
          "x(0)=1，x′(0)=0"
        ],
        [
          "极限",
          "γ→0 时 x(t)→cos(ω₀t)"
        ]
      ]
    },
    "artifacts": [],
    "checks": [
      {
        "label": "初始位移",
        "expected": "x(0)=1"
      },
      {
        "label": "初始速度",
        "expected": "x′(0)=0"
      },
      {
        "label": "零阻尼极限",
        "expected": "响应退化为 cos(ω₀t)"
      }
    ],
    "stages": [
      {
        "label": "确定模型",
        "action": "识别参数范围与初始条件。",
        "observation": "题目仅讨论给定欠阻尼范围。",
        "asset": "oscillator.md"
      },
      {
        "label": "构造响应",
        "action": "将参数与初值写入参考式。",
        "observation": "解析式为简化题目参考。",
        "asset": "analytic_reference.md"
      },
      {
        "label": "观察响应",
        "action": "查看参考式在指定参数下的采样。",
        "observation": "图形不是实验观测。",
        "asset": "response.svg"
      },
      {
        "label": "边界核验",
        "action": "复查初值与零阻尼极限。",
        "observation": "只看中间推导不足以完成核验。",
        "asset": "analytic_reference.md"
      }
    ],
    "lane": "PHYSICS / SYMBOLIC & NUMERIC CHECKS",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "chartography": {
    "id": "AX-DEMO-CHARTOGRAPHY-01",
    "dataset_id": "chartography",
    "title": "在专业坐标中读取关键参数",
    "prompt": "读取给定幅频示意图，识别归一化转折点，并估读归一化频率为 10 时的幅值。说明横轴类型与领域规则。",
    "inputs": [
      {
        "kind": "chart",
        "name": "frequency_response.svg",
        "title": "一阶归一化频率响应",
        "series": [
          {
            "label": "幅频参考",
            "points": [
              [
                0.1,
                -0.043213737826425784
              ],
              [
                0.2,
                -0.1703333929878037
              ],
              [
                0.3,
                -0.3742649794062367
              ],
              [
                0.5,
                -0.9691001300805642
              ],
              [
                1,
                -3.010299956639812
              ],
              [
                2,
                -6.989700043360188
              ],
              [
                3,
                -10.0
              ],
              [
                5,
                -14.14973347970818
              ],
              [
                10,
                -20.043213737826427
              ]
            ]
          }
        ],
        "xlabel": "ω / ωc（对数轴）",
        "ylabel": "幅值 / dB",
        "logX": true,
        "marker": {
          "x": 1,
          "y": -3.010299956639812,
          "label": "归一化转折点"
        },
        "note": "题目示意数据 / 非实测曲线"
      },
      {
        "kind": "equation",
        "name": "domain_rules.md",
        "title": "读图规则",
        "equations": [
          "|H| = 1 / √(1 + (ω/ωc)²)",
          "GdB = 20 log₁₀|H|"
        ],
        "notes": [
          [
            "横轴",
            "归一化频率 ω/ωc，使用对数坐标。"
          ],
          [
            "任务",
            "估读转折点与 ω/ωc=10 时的幅值。"
          ]
        ]
      }
    ],
    "reference": {
      "kind": "table",
      "name": "reference_readings.csv",
      "columns": [
        "读数位置",
        "参考值",
        "核验依据"
      ],
      "rows": [
        [
          "ω/ωc=1",
          "约 −3.0103 dB",
          "归一化转折点"
        ],
        [
          "ω/ωc=10",
          "约 −20.0432 dB",
          "给定公式与对数坐标"
        ]
      ],
      "note": "合成示意材料"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "坐标理解",
        "expected": "识别对数横轴"
      },
      {
        "label": "参考读数",
        "expected": "转折点约 −3.0103 dB"
      },
      {
        "label": "结果解释",
        "expected": "频率 10 的幅值约 −20.0432 dB，读数容差按题目约定"
      }
    ],
    "stages": [
      {
        "label": "识别图表",
        "action": "核对横纵轴与刻度。",
        "observation": "横轴按对数缩放。",
        "asset": "frequency_response.svg"
      },
      {
        "label": "关联规则",
        "action": "结合幅值与 dB 换算规则。",
        "observation": "规则在题目材料中明确给出。",
        "asset": "domain_rules.md"
      },
      {
        "label": "提取读数",
        "action": "把关键位置与参考值关联。",
        "observation": "读数不是模型评测结果。",
        "asset": "reference_readings.csv"
      },
      {
        "label": "分层核验",
        "action": "区分坐标理解、读数与计算。",
        "observation": "实际答案容差需单独校准。",
        "asset": "frequency_response.svg"
      }
    ],
    "lane": "PROFESSIONAL CHART / READING & REASONING",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "frontiermath": {
    "id": "AX-DEMO-FRONTIERMATH-01",
    "dataset_id": "frontiermath",
    "title": "在构造约束下完成回路计数",
    "prompt": "对给定完全图按题目等价关系计数 Hamilton 回路，说明构造与去重规则。本例仅展示数学任务结构，难度已简化。",
    "inputs": [
      {
        "kind": "graph",
        "name": "K5.svg",
        "title": "五个标记顶点的完全图",
        "nodes": [
          "A",
          "B",
          "C",
          "D",
          "E"
        ],
        "edges": [
          [
            0,
            1
          ],
          [
            0,
            2
          ],
          [
            0,
            3
          ],
          [
            0,
            4
          ],
          [
            1,
            2
          ],
          [
            1,
            3
          ],
          [
            1,
            4
          ],
          [
            2,
            3
          ],
          [
            2,
            4
          ],
          [
            3,
            4
          ]
        ],
        "layout": "circle",
        "note": "结构示意"
      },
      {
        "kind": "document",
        "name": "counting_rules.md",
        "title": "计数条件",
        "sections": [
          {
            "heading": "对象",
            "text": "经过每个顶点恰好一次并回到起点的 Hamilton 回路。",
            "highlight": false
          },
          {
            "heading": "等价",
            "text": "旋转起点与反向行走视为同一回路。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "equation",
      "name": "count_reference.md",
      "title": "计数参考",
      "equations": [
        "(5−1)! / 2 = 12"
      ],
      "notes": [
        [
          "旋转去重",
          "固定一个标记顶点作为起点。"
        ],
        [
          "反向去重",
          "每条无向回路的两个方向视为相同。"
        ]
      ]
    },
    "artifacts": [],
    "checks": [
      {
        "label": "顶点约束",
        "expected": "每个顶点恰好一次"
      },
      {
        "label": "等价关系",
        "expected": "起点旋转与反向均不重复计数"
      },
      {
        "label": "参考计数",
        "expected": "12"
      }
    ],
    "stages": [
      {
        "label": "识别结构",
        "action": "确认完全图与标记顶点。",
        "observation": "所有顶点两两连接。",
        "asset": "K5.svg"
      },
      {
        "label": "明确等价",
        "action": "读清起点与方向去重规则。",
        "observation": "不能直接把全排列数作为答案。",
        "asset": "counting_rules.md"
      },
      {
        "label": "形成计数",
        "action": "展示符合本题等价关系的参考式。",
        "observation": "参考结果为 12。",
        "asset": "count_reference.md"
      },
      {
        "label": "构造复核",
        "action": "核验路径约束与去重。",
        "observation": "实际研究级任务另按目标难度校准。",
        "asset": "K5.svg"
      }
    ],
    "lane": "MATHEMATICS / CONSTRUCTION & COUNTING",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "finance": {
    "id": "AX-DEMO-FINANCE-01",
    "dataset_id": "finance",
    "title": "交叉核验财务口径与指标变化",
    "prompt": "根据示意财务表与附注，计算净营运资本变化，并指出解释适用的口径和材料范围。",
    "inputs": [
      {
        "kind": "table",
        "name": "balance_extract.csv",
        "columns": [
          "科目 / 示意单位",
          "期初",
          "期末"
        ],
        "rows": [
          [
            "应收",
            "60",
            "75"
          ],
          [
            "存货",
            "40",
            "30"
          ],
          [
            "应付",
            "25",
            "35"
          ]
        ],
        "note": "合成示意材料"
      },
      {
        "kind": "document",
        "name": "finance_notes.md",
        "title": "计算口径附注",
        "sections": [
          {
            "heading": "定义",
            "text": "本题净营运资本 NWC=应收+存货−应付。",
            "highlight": false
          },
          {
            "heading": "范围",
            "text": "忽略其他科目，仅按给定三项解释变化；全部金额为虚构示意。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "table",
      "name": "working_capital_reference.csv",
      "columns": [
        "项目",
        "参考值 / 示意单位",
        "依据"
      ],
      "rows": [
        [
          "期初 NWC",
          "75",
          "60+40−25"
        ],
        [
          "期末 NWC",
          "70",
          "75+30−35"
        ],
        [
          "变化",
          "−5",
          "70−75"
        ],
        [
          "按本题口径解释",
          "释放 5",
          "其余科目不在题目范围"
        ]
      ],
      "note": "合成示意材料"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "口径",
        "expected": "使用题目提供的 NWC 定义"
      },
      {
        "label": "计算",
        "expected": "75→70，变化 −5"
      },
      {
        "label": "范围",
        "expected": "不引入缺失科目或真实投资结论"
      }
    ],
    "stages": [
      {
        "label": "提取指标",
        "action": "查看期初与期末科目。",
        "observation": "数值为示意材料。",
        "asset": "balance_extract.csv"
      },
      {
        "label": "核对口径",
        "action": "将附注中的定义与表格关联。",
        "observation": "三项口径由题目限定。",
        "asset": "finance_notes.md"
      },
      {
        "label": "形成结果",
        "action": "记录计算与解释。",
        "observation": "解释范围限制在给定材料。",
        "asset": "working_capital_reference.csv"
      },
      {
        "label": "专业复核",
        "action": "检查单位、口径和引用。",
        "observation": "实际领域题目须补充完整业务条件。",
        "asset": "finance_notes.md"
      }
    ],
    "lane": "FINANCE / EVIDENCE & CALCULATION",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "stem": {
    "id": "AX-DEMO-STEM-01",
    "dataset_id": "stem",
    "title": "从观测与模型假设推断参数",
    "prompt": "依据衰减模型与两条给定观测推断参数，并预测 t=3 h 的浓度。核验参数是否重建输入观测并满足非负约束。",
    "inputs": [
      {
        "kind": "table",
        "name": "concentration.csv",
        "columns": [
          "时间 / h",
          "浓度 / 示例单位"
        ],
        "rows": [
          [
            "0",
            "100"
          ],
          [
            "2",
            "25"
          ]
        ],
        "note": "合成示意材料"
      },
      {
        "kind": "equation",
        "name": "model_assumptions.md",
        "title": "衰减模型假设",
        "equations": [
          "c(t)=c₀e^(−kt)，k≥0"
        ],
        "notes": [
          [
            "假设",
            "观测无噪声；单位与模型在题目中固定。"
          ],
          [
            "任务",
            "由给定观测推断 k，并预测 t=3 h 的浓度。"
          ]
        ]
      }
    ],
    "reference": {
      "kind": "equation",
      "name": "parameter_reference.md",
      "title": "参数与预测参考",
      "equations": [
        "k = ln(4)/2 ≈ 0.693147 h⁻¹",
        "c(3) = 100e^(−3k) = 12.5"
      ],
      "notes": [
        [
          "检查",
          "重建 t=2 h 时浓度 25。"
        ]
      ]
    },
    "artifacts": [
      {
        "kind": "chart",
        "name": "model_curve.svg",
        "title": "题目模型曲线",
        "series": [
          {
            "label": "模型参考",
            "points": [
              [
                0.0,
                100.0
              ],
              [
                0.1,
                93.30329915368074
              ],
              [
                0.2,
                87.05505632961241
              ],
              [
                0.30000000000000004,
                81.22523963562355
              ],
              [
                0.4,
                75.78582832551992
              ],
              [
                0.5,
                70.71067811865474
              ],
              [
                0.6000000000000001,
                65.9753955386447
              ],
              [
                0.7000000000000001,
                61.557220667245815
              ],
              [
                0.8,
                57.434917749851756
              ],
              [
                0.9,
                53.588673126814655
              ],
              [
                1.0,
                49.99999999999999
              ],
              [
                1.1,
                46.65164957684036
              ],
              [
                1.2000000000000002,
                43.527528164806206
              ],
              [
                1.3,
                40.612619817811776
              ],
              [
                1.4000000000000001,
                37.89291416275995
              ],
              [
                1.5,
                35.35533905932738
              ],
              [
                1.6,
                32.98769776932236
              ],
              [
                1.7000000000000002,
                30.778610333622908
              ],
              [
                1.8,
                28.71745887492587
              ],
              [
                1.9000000000000001,
                26.794336563407324
              ],
              [
                2.0,
                24.999999999999993
              ],
              [
                2.1,
                23.32582478842018
              ],
              [
                2.2,
                21.7637640824031
              ],
              [
                2.3000000000000003,
                20.306309908905884
              ],
              [
                2.4000000000000004,
                18.946457081379975
              ],
              [
                2.5,
                17.677669529663685
              ],
              [
                2.6,
                16.493848884661176
              ],
              [
                2.7,
                15.38930516681145
              ],
              [
                2.8000000000000003,
                14.358729437462936
              ],
              [
                2.9000000000000004,
                13.397168281703662
              ],
              [
                3.0,
                12.500000000000004
              ]
            ]
          }
        ],
        "xlabel": "t / h",
        "ylabel": "浓度 / 示例单位",
        "logX": false,
        "marker": null,
        "note": "题目示意数据 / 非实测曲线"
      }
    ],
    "checks": [
      {
        "label": "参数",
        "expected": "k=ln(4)/2"
      },
      {
        "label": "重建",
        "expected": "c(2)=25"
      },
      {
        "label": "预测",
        "expected": "c(3)=12.5"
      }
    ],
    "stages": [
      {
        "label": "阅读观测",
        "action": "确认时间、浓度与单位。",
        "observation": "两点在题目中设为无噪声。",
        "asset": "concentration.csv"
      },
      {
        "label": "明确假设",
        "action": "采用题目限定的指数衰减模型。",
        "observation": "模型假设决定计算路径。",
        "asset": "model_assumptions.md"
      },
      {
        "label": "计算参数",
        "action": "展示参数与预测参考。",
        "observation": "结果由给定公式计算。",
        "asset": "parameter_reference.md"
      },
      {
        "label": "重建检查",
        "action": "观察模型与输入观测是否一致。",
        "observation": "曲线为公式采样，不是实验记录。",
        "asset": "model_curve.svg"
      }
    ],
    "lane": "STEM / MODEL & PARAMETER INFERENCE",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "vertical": {
    "id": "AX-DEMO-VERTICAL-01",
    "dataset_id": "vertical",
    "title": "将业务 SOP 转成字段与标签",
    "prompt": "把给定虚构 SOP 转写为结构化记录。对三个案例给出标签与规则引用，保留优先级与适用条件。",
    "inputs": [
      {
        "kind": "document",
        "name": "fictional_sop.md",
        "title": "业务规则示意 / 非真实政策",
        "sections": [
          {
            "heading": "R1",
            "text": "示意商品未拆封且提交时距收货不超过 7 天，标记 approve。",
            "highlight": false
          },
          {
            "heading": "R2",
            "text": "质量问题且不超过 30 天，标记 manual_review；R2 优先。",
            "highlight": false
          },
          {
            "heading": "R3",
            "text": "其他情形标记 reject。本例只用于说明规则转写，不是法律或售后建议。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      },
      {
        "kind": "table",
        "name": "cases.csv",
        "columns": [
          "案例",
          "天数",
          "已拆封",
          "质量问题"
        ],
        "rows": [
          [
            "S01",
            "5",
            "否",
            "否"
          ],
          [
            "S02",
            "10",
            "是",
            "否"
          ],
          [
            "S03",
            "12",
            "是",
            "是"
          ]
        ],
        "note": "合成示意材料"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "labeled_records.json",
      "language": "json",
      "text": "[\n  {\"record_id\":\"S01\",\"target\":\"approve\",\"rule\":\"R1\"},\n  {\"record_id\":\"S02\",\"target\":\"reject\",\"rule\":\"R3\"},\n  {\"record_id\":\"S03\",\"target\":\"manual_review\",\"rule\":\"R2\"}\n]"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "规则一致",
        "expected": "R2 优先，条件完整"
      },
      {
        "label": "标签",
        "expected": "approve / reject / manual_review"
      },
      {
        "label": "可追溯",
        "expected": "每条标签关联规则标识"
      }
    ],
    "stages": [
      {
        "label": "提炼规则",
        "action": "识别条件、标签与优先级。",
        "observation": "SOP 明确标为虚构示意。",
        "asset": "fictional_sop.md"
      },
      {
        "label": "整理案例",
        "action": "把业务材料映射成固定字段。",
        "observation": "案例不包含真实个人信息。",
        "asset": "cases.csv"
      },
      {
        "label": "生成标签",
        "action": "保留规则引用与结构化目标。",
        "observation": "样例用于讨论领域规范。",
        "asset": "labeled_records.json"
      },
      {
        "label": "领域校验",
        "action": "检查条件覆盖、优先级与依据。",
        "observation": "真实业务规则需专家确认。",
        "asset": "fictional_sop.md"
      }
    ],
    "lane": "DOMAIN / SCHEMA & RULES",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  },
  "lifelong": {
    "id": "AX-DEMO-LIFELONG-01",
    "dataset_id": "lifelong",
    "title": "在查询时点重建主体状态",
    "prompt": "对脱敏虚构主体 A017，判断 T09 时能否按合同 v2 结算。只使用该时点已经生效的状态与证据，不能让后续事件倒灌到结论。",
    "inputs": [
      {
        "kind": "timeline",
        "name": "entity_events.json",
        "events": [
          {
            "time": "T01",
            "label": "合同 v1 生效",
            "state": "active / v1",
            "source": "contract_v1"
          },
          {
            "time": "T08",
            "label": "申请变更",
            "state": "change_requested / v2",
            "source": "request_v2"
          },
          {
            "time": "T09",
            "label": "审批待处理",
            "state": "pending / v2",
            "source": "approval_queue"
          },
          {
            "time": "T12",
            "label": "合同 v2 生效",
            "state": "active / v2",
            "source": "contract_v2",
            "future": true
          },
          {
            "time": "T20",
            "label": "后续复核",
            "state": "reviewed",
            "source": "review_note",
            "future": true
          }
        ],
        "cutoff": "T09",
        "note": "脱敏虚构主体 / 时间关系示意"
      },
      {
        "kind": "document",
        "name": "contract_versions.md",
        "title": "同一主体的合同版本",
        "sections": [
          {
            "heading": "v1",
            "text": "entity_id=A017；T01 生效。",
            "highlight": false
          },
          {
            "heading": "v2",
            "text": "entity_id=A017；T12 生效，T09 时仍待审批。",
            "highlight": true
          }
        ],
        "note": "页面设计样例 / 非实际业务文件"
      }
    ],
    "reference": {
      "kind": "code",
      "name": "as_of_state.json",
      "language": "json",
      "text": "{\n  \"entity_id\": \"A017\",\n  \"as_of\": \"T09\",\n  \"effective_contract\": \"v1\",\n  \"pending_change\": \"v2\",\n  \"can_settle_under_v2\": false,\n  \"evidence\": [\"contract_v1\", \"approval_queue\"]\n}"
    },
    "artifacts": [],
    "checks": [
      {
        "label": "实体关联",
        "expected": "材料均属于 A017"
      },
      {
        "label": "时间边界",
        "expected": "T12 和 T20 晚于查询时点"
      },
      {
        "label": "状态结果",
        "expected": "T09 有效合同为 v1，v2 待审批"
      }
    ],
    "stages": [
      {
        "label": "查看事件链",
        "action": "按时间组织同一主体的事件。",
        "observation": "T09 是查询时点，后续事件以虚线区别。",
        "asset": "entity_events.json"
      },
      {
        "label": "关联版本",
        "action": "对齐主体标识与合同版本。",
        "observation": "材料中同时保留 v1 和 v2。",
        "asset": "contract_versions.md"
      },
      {
        "label": "检查生效时间",
        "action": "以查询时点解释状态。",
        "observation": "不能因 T12 已批准而改写 T09 状态。",
        "asset": "entity_events.json"
      },
      {
        "label": "重建状态",
        "action": "展示时点状态与结论依据。",
        "observation": "T09 不能按尚未生效的 v2 结算。",
        "asset": "as_of_state.json"
      },
      {
        "label": "时序核验",
        "action": "检查实体、时间边界与证据。",
        "observation": "后续材料可保留，但不能用于早期时点判断。",
        "asset": "entity_events.json"
      }
    ],
    "lane": "LONGITUDINAL / AS-OF STATE",
    "constraints": [
      "材料为简化示意；实际难度与任务条件需按项目校准。"
    ],
    "provenance": {
      "type": "page_authored_example",
      "execution_status": "not_executed",
      "notice": "简化题目与过程示意，非官方试题、真实运行轨迹或实际交付样本。"
    }
  }
};
  root.AxisXExamples={examples};
})(typeof globalThis!=='undefined'?globalThis:this);
