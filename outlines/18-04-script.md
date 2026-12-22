# 比较基因组杂交技术、生物芯片技术、基因测序及组学技术与人工智能病理技术（第4讲）

> 本讲对应教学大纲"第十八章 病理学诊断与研究技术"中比较基因组杂交、生物芯片、基因测序、转录组测序、DNA甲基化、生物信息学及人工智能病理技术部分，2学时（90分钟）。
> 教材依据：《病理学》第10版（卞修武、李一雷主编，人民卫生出版社，2024）第十九章第十至十六节（第十版新增内容）。

---

## 一、本讲基本信息

| 项目 | 内容 |
|------|------|
| 所属章节 | 病理学诊断与研究技术——CGH、生物芯片、基因测序、组学、生物信息、AI病理 |
| 理论学时 | 2学时 |
| 课程定位 | 分子病理与精准医学的前沿技术 |
| 前修知识 | FISH、PCR、DNA/RNA结构、染色体异常 |

### 教学目标

- **掌握**：比较基因组杂交（CGH）的基本原理；基因测序（Sanger测序、二代测序NGS）的原理；转录组测序和DNA甲基化检测的概念；人工智能病理（AI pathology）的概念和应用。
- **熟悉**：生物芯片技术（基因芯片、蛋白芯片）的原理；生物信息学在病理中的作用；多组学技术的整合应用。
- **了解**：三代测序、单细胞测序、空间转录组；AI病理在肿瘤诊断、预后预测中的最新进展。

### 重点与难点

- **重点**：CGH检测染色体拷贝数变异；Sanger测序与NGS的区别；多基因检测（panel）在肿瘤精准医学中的应用；DNA甲基化与肿瘤；AI病理的工作流程（WSI→深度学习→辅助诊断）。
- **难点**：CGH与FISH的关系；NGS的高通量如何实现；多组学整合分析；AI病理的训练、验证和临床转化。

---

## 二、导入：从"为什么需要测几十上百个基因"说起

> **课堂引入**：一位晚期肺癌患者，医生不再只测EGFR一个基因，而是做一个"大panel"——同时检测500多个基因，看有没有EGFR、ALK、ROS1、KRAS、BRAF、MET等突变，以及TMB、MSI、PD-L1等指标，以选择最合适的靶向药或免疫治疗。这就是"精准医学"时代的病理。为什么需要这么多基因？这些技术是如何实现的？AI病理又如何帮助病理医生？这就是本讲要解答的问题。

---

## 三、正文讲解

### （一）比较基因组杂交技术（comparative genomic hybridization, CGH）

#### 1. 基本原理

- CGH是一种**全基因组扫描**技术，用于检测肿瘤细胞基因组中**染色体拷贝数变异（copy number variation, CNV）**——即染色体片段的缺失（loss）或扩增（gain/amplification）。
- **方法**：
  1. 从肿瘤组织中提取基因组DNA，用绿色荧光标记；
  2. 从正常对照组织中提取基因组DNA，用红色荧光标记；
  3. 将两者等量混合，与正常人中期染色体标本进行**竞争性原位杂交**；
  4. 荧光显微镜下观察每条染色体上绿/红荧光强度比；
  5. 绿色>红色→该染色体区域扩增；红色>绿色→该区域缺失；红绿相等→正常。

#### 2. 特点和应用

- 优点：一次实验即可检测全基因组的染色体拷贝数变化，不需预先知道异常位点；
- 缺点：分辨率有限（约5~10Mb），不能检测点突变和平衡易位；
- 应用：
  - 肿瘤基因组畸变谱分析；
  - 发现新的肿瘤相关基因位点（如扩增区域可能含癌基因，缺失区域可能含抑癌基因）；
  - 肿瘤分型、预后评估。

**阵列CGH（array CGH, aCGH）**：将探针固定在芯片上（而非中期染色体），分辨率大大提高（可达kb级），可检测染色体微小片段的缺失和扩增。

**CGH在病理诊断中的典型应用**：
- 神经胶质瘤：1p/19q共缺失（少突胶质细胞瘤）、EGFR扩增（胶质母细胞瘤）；
- 乳腺癌：HER2扩增（17q12）、8q24扩增（MYC）；
- 肾细胞癌：3p缺失（VHL基因所在区域）；
- 软组织肿瘤：特征性染色体易位/缺失辅助诊断；
- 先天异常：产前诊断中染色体微缺失/微重复综合征（如DiGeorge综合征22q11.2缺失）。

---

### （二）生物芯片技术（biochip / microarray）

#### 1. 概念

- 生物芯片是将大量生物分子（DNA、cDNA、蛋白、抗体等）按预设阵列固定在固相支持物（玻璃片、硅片、膜）上，一次同时检测成千上万种分子的技术。
- 具有高通量、并行化、微型化的特点。

#### 2. 主要类型

**（1）基因芯片（DNA microarray）**：
- 固定大量寡核苷酸探针；
- 与待测样品cDNA（标记荧光）杂交；
- 检测基因表达谱（expression profiling）——同时检测成千上万基因的mRNA水平；
- 用于：肿瘤分子分型（如乳腺癌PAM50分型：Luminal A、Luminal B、HER2富集、基底样型）、基因差异表达分析。

**（2）蛋白芯片（protein microarray）**：
- 固定蛋白或抗体；
- 检测血清中自身抗体、细胞因子、蛋白质相互作用；
- 用于疾病标志物筛选、自身免疫病研究。

#### 3. 应用

- 肿瘤分子分型：将形态学相似的肿瘤按基因表达谱分成不同亚型，各亚型预后和治疗反应不同；
- 药物筛选、毒理研究；
- 疾病标志物发现。

---

### （三）基因测序技术（gene sequencing）

#### 1. Sanger测序（第一代测序）

- 由Frederick Sanger于1977年发明；
- 原理：双脱氧核苷酸（ddNTP）链末端终止法；
- 特点：
  - 读长约500~1000bp；
  - 准确率高（>99.9%）；
  - 通量低（一次只能测一条序列）；
- 应用：单基因遗传病检测、已知基因突变验证、微生物鉴定。

#### 2. 二代测序（next-generation sequencing, NGS；高通量测序）

- 2005年起出现，以Illumina Solexa为代表；
- 原理：
  - 大规模并行测序——同时对几十万到几百万条DNA分子进行测序；
  - 边合成边测序（sequencing by synthesis, SBS）；
  - 每次反应通过荧光基团标记的dNTP检测掺入的碱基；
- 特点：
  - 高通量（一次可测几十Gb到Tb级数据）；
  - 成本大幅下降（人类全基因组测序成本从2001年的30亿美元降至现在约1000美元）；
  - 读长较短（100~300bp）；
- 应用：
  - **肿瘤大panel检测**：一次检测数百个肿瘤相关基因的突变、插入缺失、融合、CNV；
  - 全外显子测序（WES）、全基因组测序（WGS）；
  - 液体活检（ctDNA）——从外周血循环肿瘤DNA中检测肿瘤突变；
  - 无创产前筛查（NIPT）。

#### 3. 三代测序（third-generation sequencing）

- 代表：PacBio单分子实时测序（SMRT）、Oxford Nanopore纳米孔测序；
- 特点：
  - 单分子测序，不需PCR扩增；
  - 读长极长（可达数十kb到Mb）；
  - 可检测碱基修饰（如甲基化）；
  - 准确率略低于二代。

---

### （四）转录组测序技术（transcriptome sequencing, RNA-seq）【第十版新增】

#### 1. 概念

- **转录组（transcriptome）**：细胞内所有转录产物（mRNA、非编码RNA）的总和。
- 转录组测序（RNA-seq）：用NGS技术对细胞转录组进行高通量测序，定量分析基因表达水平、可变剪接、融合基因、新转录本。

#### 2. 应用

- **基因表达定量**：比较不同疾病状态、治疗前后基因表达差异；
- **融合基因检测**：如肺癌的EML4-ALK、白血病的BCR-ABL；
- **可变剪接分析**：同一基因在不同组织产生不同转录本；
- **非编码RNA研究**：miRNA、lncRNA、circRNA；
- **肿瘤分子分型**：基于表达谱将肿瘤分成不同亚型，指导治疗。

---

### （五）DNA甲基化检测技术（DNA methylation detection）【第十版新增】

#### 1. 概念

- **DNA甲基化**：在DNA甲基转移酶（DNMT）作用下，CpG岛胞嘧啶第5位碳原子被甲基化（5-mC）；
- 是最重要的表观遗传修饰之一，不改变DNA序列，但调控基因表达；
- 启动子区高甲基化→基因沉默；低甲基化→基因激活。

#### 2. 与肿瘤的关系

- 肿瘤细胞常出现：
  - 抑癌基因启动子区**高甲基化**→抑癌基因沉默（如p16、BRCA1、MLH1）；
  - 全基因组**低甲基化**→基因组不稳定、癌基因激活。
- **微卫星不稳定（MSI）**：由错配修复基因（MLH1等）启动子高甲基化导致。

#### 3. 检测方法

- **甲基化特异性PCR（MSP）**：亚硫酸氢钠处理后，未甲基化的C变为U，甲基化的C保持C，用甲基化/非甲基化特异引物扩增；
- **甲基化芯片（Illumina 450K/EPIC）**：全基因组甲基化位点扫描；
- **甲基化测序（WGBS，全基因组亚硫酸氢盐测序）**：单碱基分辨率检测全基因组甲基化。

#### 4. 应用

- 肿瘤早期诊断标志物（血液/体液中甲基化DNA检测，如Septin9甲基化检测结直肠癌）；
- 预后判断；
- 甲基化抑制剂（如5-aza）治疗骨髓增生异常综合征。

---

### （六）生物信息学技术（bioinformatics）

- 生物信息学是综合生物学、计算机科学、统计学的交叉学科；
- 在病理中的作用：
  1. **数据存储和管理**：测序数据、数字病理切片（WSI）的存储和检索；
  2. **序列分析**：基因突变注释、变异致病性预测（SIFT、PolyPhen、CADD等算法）；
  3. **多组学整合**：将基因组、转录组、表观组、蛋白组数据整合，构建分子网络；
  4. **数据库**：TCGA（癌症基因组图谱）、COSMIC、cBioPortal等公共数据库；
  5. **可视化**：热图、火山图、生存曲线、基因组圈图。

---

### （七）人工智能病理技术（artificial intelligence in pathology, AI pathology）

#### 1. 概念

- 利用人工智能（特别是**深度学习，deep learning**）对数字病理切片（WSI）进行自动分析、识别和诊断。
- 是数字病理与AI结合的产物，被认为是病理学未来发展的重要方向。

#### 2. 基本流程

1. **全切片扫描（WSI）**：将病理切片数字化；
2. **数据标注**：病理医师在WSI上标注病变区域、类别；
3. **模型训练**：用卷积神经网络（CNN）等深度学习模型学习标注数据；
4. **模型验证**：在独立测试集上验证准确性；
5. **临床应用**：辅助病理医生阅片、定量分析、报告生成。

#### 3. 主要应用方向

1. **肿瘤检测和分类**：
   - 自动检测组织切片中的肿瘤区域（如前列腺癌、乳腺癌、肺癌、结直肠癌）；
   - 区分肿瘤与正常组织、良恶性。

2. **预后和疗效预测**：
   - 基于病理图像特征预测患者预后（如胃癌、乳腺癌的生存分析）；
   - 预测免疫治疗疗效（肿瘤浸润淋巴细胞TIL的自动计数）。

3. **定量病理指标**：
   - 自动计数有丝分裂象（如乳腺癌）；
   - 评估Ki-67增殖指数；
   - 肿瘤浸润淋巴细胞（TIL）定量；
   - 激素受体、HER2等IHC结果自动判读。

4. **罕见病和形态学不典型病例辅助诊断**。

5. **远程病理和基层医院帮扶**：AI辅助基层病理医生提高诊断水平。

#### 4. 现状与挑战

- **进展**：
  - 2021年FDA首款AI病理辅助诊断软件（前列腺癌）获批；
  - 我国在肺癌、胃癌、乳腺癌、宫颈癌等AI病理产品上快速发展；
- **挑战**：
  - 数据质量和标注一致性；
  - 模型泛化能力（不同医院、不同染色方案、不同设备）；
  - 可解释性（"黑箱"问题）；
  - 法规、伦理、责任划分；
  - AI是辅助工具，**最终诊断由病理医师负责**。

> **教学展望**：AI病理正在从"辅助诊断"走向"预测预后"和"指导治疗"，与多组学技术结合，将开启"精准病理"时代。

#### 4. 多组学整合（multi-omics integration）

- 现代精准医学不再满足于单一层次的检测，而是将多个层次的组学数据整合：
  - **基因组**（DNA突变、CNV）；
  - **转录组**（mRNA表达、融合基因）；
  - **表观组**（DNA甲基化、组蛋白修饰）；
  - **蛋白组**（蛋白质表达和修饰）；
  - **影像组学**（radiomics，从CT/MRI/病理切片提取定量特征）；
  - **临床信息**（病史、治疗反应、生存）。
- 通过生物信息学整合分析，构建患者的"分子肖像"，实现个体化治疗。

---

## 四、本讲小结

1. **CGH（比较基因组杂交）**：全基因组扫描染色体拷贝数变异（缺失/扩增），aCGH分辨率更高；用于肿瘤基因组畸变谱分析。
2. **生物芯片**：基因芯片检测基因表达谱（肿瘤分子分型），蛋白芯片检测蛋白/抗体。
3. **基因测序**：
   - Sanger（一代）：准确、低通量；
   - NGS（二代）：高通量、低成本，肿瘤大panel、WES/WGS、液体活检；
   - 三代：长读长、单分子。
4. **转录组测序（RNA-seq）**：基因表达定量、融合基因、可变剪接。
5. **DNA甲基化**：表观遗传调控，肿瘤中抑癌基因高甲基化沉默、全基因组低甲基化；用于早期诊断标志物。
6. **生物信息学**：数据管理、变异注释、多组学整合、数据库（TCGA、COSMIC）。
7. **AI病理**：基于WSI和深度学习，辅助肿瘤检测、定量指标、预后预测；是病理学的未来方向，但仍是辅助工具，最终诊断由病理医师负责。

---

## 五、思考题

1. 简述CGH的原理。它与FISH有何异同？
2. 比较Sanger测序与二代测序（NGS）的原理和应用。
3. 什么是转录组测序？它与基因芯片有何互补？
4. DNA甲基化与肿瘤发生有何关系？检测甲基化有何临床意义？
5. 简述AI病理的基本流程。它在病理诊断中有哪些应用？
6. 为什么说AI病理是"辅助工具"？它面临哪些挑战？

---

## 六、参考依据

- 主教材：卞修武，李一雷主编.《病理学》第10版. 人民卫生出版社，2024. 第十九章第十至十六节.
- 参考教材：步宏，李一雷主编.《病理学》第3版（8年制/长学制）. 人民卫生出版社. 附录二.
- 教学大纲：《病理学第十版详细教学大纲》第十八章 病理学诊断与研究技术部分.
- 参考：TCGA Research Network. Nature. 2013; 等.
- 参考：Muirs Textbook of Pathology, 14th ed. Molecular pathology章节.

---

# English Translation

# Comparative Genomic Hybridization, Biochips, Gene Sequencing and Omics, and AI Pathology (Lecture 4)

> This lecture corresponds to the sections on comparative genomic hybridization, biochips, gene sequencing, transcriptome sequencing, DNA methylation, bioinformatics, and AI pathology in Chapter 18 "Pathological Diagnostic and Research Techniques" of the teaching syllabus, for 2 credit hours (90 minutes).
> Textbook basis: *Pathology*, 10th ed. (Bian Xiuwu, Li Yilei, eds.; People's Medical Publishing House, 2024), Chapter 19, Sections 10–16 (new content in the 10th edition).

---

## I. Basic Information

| Item | Content |
|------|---------|
| Chapter | Diagnostic and research techniques — CGH, biochip, sequencing, omics, bioinformatics, AI pathology |
| Theory hours | 2 credit hours |
| Course position | Frontier technologies of molecular pathology and precision medicine |
| Prerequisite knowledge | FISH, PCR, DNA/RNA structure, chromosomal abnormalities |

### Learning Objectives

- **Master**: The basic principle of comparative genomic hybridization (CGH); the principles of Sanger sequencing and next-generation sequencing (NGS); the concepts of transcriptome sequencing and DNA methylation detection; the concept and applications of AI pathology.
- **Be familiar with**: The principles of biochips (DNA microarray, protein microarray); the role of bioinformatics in pathology; integrated multi-omics applications.
- **Understand**: Third-generation sequencing, single-cell sequencing, spatial transcriptomics; recent advances of AI pathology in tumor diagnosis and prognosis.

### Key Points and Difficult Points

- **Key points**: CGH for chromosomal copy-number variation; Sanger vs. NGS; multi-gene panel testing in precision oncology; DNA methylation in cancer; the AI pathology workflow (WSI → deep learning → decision support).
- **Difficult points**: Relationship between CGH and FISH; how NGS achieves high throughput; multi-omics integration; AI pathology training, validation, and clinical translation.

---

## II. Introduction: "Why Do We Need to Test Dozens or Hundreds of Genes?"

> **Classroom opening**: For a patient with advanced lung cancer, the physician no longer tests only EGFR but runs a "large panel" — simultaneously detecting more than 500 genes for EGFR, ALK, ROS1, KRAS, BRAF, MET mutations, plus TMB, MSI, and PD-L1 — to choose the most appropriate targeted or immunotherapy. This is pathology in the "precision medicine" era. Why so many genes? How are these techniques implemented? How does AI pathology help pathologists? This lecture answers these questions.

---

## III. Main Text

### (A) Comparative Genomic Hybridization (CGH)

#### 1. Basic Principle

- CGH is a **whole-genome scanning** technique for detecting **copy-number variation (CNV)** in tumor genomes — i.e., chromosomal segment loss (deletion) or gain (amplification).
- **Method**:
  1. Extract genomic DNA from tumor tissue and label with green fluorochrome;
  2. Extract genomic DNA from normal control tissue and label with red fluorochrome;
  3. Mix them equally and perform **competitive in situ hybridization** with normal human metaphase chromosomes;
  4. Under fluorescence microscopy, measure the green/red ratio along each chromosome;
  5. Green > red → amplification; red > green → deletion; equal → normal.

#### 2. Features and Applications

- Advantages: one experiment scans the entire genome for copy-number changes, without prior knowledge of the abnormal locus;
- Limitations: limited resolution (~5–10 Mb); cannot detect point mutations or balanced translocations;
- Applications:
  - Tumor genomic aberration profiling;
  - Discovery of new cancer-associated loci (amplified regions may contain oncogenes; deleted regions may contain tumor suppressor genes);
  - Tumor classification, prognostic evaluation.

**Array CGH (aCGH)**: probes are fixed on a chip (rather than on metaphase chromosomes), greatly improving resolution (kb scale), detecting small segmental deletions and amplifications.

**Typical CGH applications in pathological diagnosis**:
- Gliomas: 1p/19q co-deletion (oligodendroglioma), EGFR amplification (glioblastoma);
- Breast cancer: HER2 amplification (17q12), 8q24 (MYC) amplification;
- Renal cell carcinoma: 3p deletion (VHL region);
- Soft-tissue tumors: characteristic translocations/deletions aid diagnosis;
- Congenital disorders: prenatal diagnosis of microdeletion/microduplication syndromes (e.g., DiGeorge syndrome 22q11.2 deletion).

---

### (B) Biochip / Microarray

#### 1. Concept

- A biochip fixes a large number of biomolecules (DNA, cDNA, proteins, antibodies) in a preset array onto a solid support (glass slide, silicon wafer, membrane) to simultaneously detect thousands of molecules.
- Features: high throughput, parallel, miniaturized.

#### 2. Main Types

**(1) DNA microarray**:
- Fixed with many oligonucleotide probes;
- Hybridized with fluorescently labeled sample cDNA;
- Detects gene expression profiles — simultaneously measuring mRNA levels of thousands of genes;
- Used for: tumor molecular subtyping (e.g., breast cancer PAM50: Luminal A, Luminal B, HER2-enriched, basal-like), differential expression analysis.

**(2) Protein microarray**:
- Fixed with proteins or antibodies;
- Detects serum autoantibodies, cytokines, protein–protein interactions;
- Used for biomarker discovery and autoimmune disease research.

#### 3. Applications

- Tumor molecular subtyping: morphologically similar tumors are divided into subtypes by expression profile, each with different prognosis and treatment response;
- Drug screening, toxicology;
- Biomarker discovery.

---

### (C) Gene Sequencing

#### 1. Sanger Sequencing (First Generation)

- Invented by Frederick Sanger in 1977;
- Principle: dideoxynucleotide (ddNTP) chain-termination method;
- Features:
  - Read length ~500–1000 bp;
  - High accuracy (>99.9%);
  - Low throughput (one read at a time);
- Applications: monogenic disease testing, verification of known mutations, microbial identification.

#### 2. Next-Generation Sequencing (NGS; High-Throughput Sequencing)

- Emerged from 2005, represented by Illumina Solexa;
- Principle:
  - Massively parallel sequencing — simultaneously sequencing hundreds of thousands to millions of DNA molecules;
  - Sequencing by synthesis (SBS);
  - Each reaction detects the incorporated base via fluorescently labeled dNTPs;
- Features:
  - High throughput (tens of Gb to Tb per run);
  - Dramatically reduced cost (human whole-genome sequencing fell from $3 billion in 2001 to about $1000 today);
  - Shorter reads (100–300 bp);
- Applications:
  - **Tumor large panel**: hundreds of cancer-related genes tested at once for mutations, indels, fusions, CNV;
  - Whole-exome sequencing (WES), whole-genome sequencing (WGS);
  - Liquid biopsy (ctDNA) — detecting tumor mutations in circulating tumor DNA from peripheral blood;
  - Non-invasive prenatal testing (NIPT).

#### 3. Third-Generation Sequencing

- Represented by PacBio single-molecule real-time (SMRT) sequencing and Oxford Nanopore sequencing;
- Features:
  - Single-molecule sequencing without PCR amplification;
  - Extremely long reads (tens of kb to Mb);
  - Detects base modifications (e.g., methylation);
  - Slightly lower accuracy than NGS.

---

### (D) Transcriptome Sequencing (RNA-seq) [new in 10th ed.]

#### 1. Concept

- **Transcriptome**: the sum of all transcripts (mRNA, non-coding RNA) in a cell.
- RNA-seq: high-throughput NGS sequencing of the cellular transcriptome to quantitatively analyze gene expression, alternative splicing, fusion genes, and novel transcripts.

#### 2. Applications

- **Gene expression quantification**: compare expression differences between disease states, before/after treatment;
- **Fusion gene detection**: e.g., EML4-ALK in lung cancer, BCR-ABL in leukemia;
- **Alternative splicing analysis**: the same gene yields different transcripts in different tissues;
- **Non-coding RNA research**: miRNA, lncRNA, circRNA;
- **Tumor molecular subtyping**: expression-based subtypes guide treatment.

---

### (E) DNA Methylation Detection [new in 10th ed.]

#### 1. Concept

- **DNA methylation**: under DNA methyltransferase (DNMT), the 5th carbon of cytosine in CpG islands is methylated (5-mC);
- One of the most important epigenetic modifications; does not change DNA sequence but regulates gene expression;
- Promoter hypermethylation → gene silencing; hypomethylation → gene activation.

#### 2. Relationship with Cancer

- Tumor cells frequently show:
  - **Hypermethylation** of tumor-suppressor gene promoters → silencing (e.g., p16, BRCA1, MLH1);
  - Genome-wide **hypomethylation** → genomic instability, oncogene activation.
- **Microsatellite instability (MSI)**: caused by promoter hypermethylation of mismatch-repair genes (MLH1, etc.).

#### 3. Detection Methods

- **Methylation-specific PCR (MSP)**: after bisulfite treatment, unmethylated C becomes U while methylated C remains C; methylation-specific and non-methylation-specific primers amplify;
- **Methylation microarray (Illumina 450K/EPIC)**: genome-wide methylation locus scanning;
- **Methylation sequencing (WGBS, whole-genome bisulfite sequencing)**: single-base resolution of genome-wide methylation.

#### 4. Applications

- Early diagnostic biomarkers (methylated DNA in blood/body fluids, e.g., Septin9 methylation for colorectal cancer);
- Prognosis;
- Methylation inhibitors (e.g., 5-aza) for myelodysplastic syndromes.

---

### (F) Bioinformatics

- Bioinformatics is an interdisciplinary field integrating biology, computer science, and statistics;
- Role in pathology:
  1. **Data storage and management**: sequencing data, digital pathology slides (WSI);
  2. **Sequence analysis**: mutation annotation, variant pathogenicity prediction (SIFT, PolyPhen, CADD);
  3. **Multi-omics integration**: integrating genomics, transcriptomics, epigenomics, proteomics to build molecular networks;
  4. **Databases**: TCGA (The Cancer Genome Atlas), COSMIC, cBioPortal;
  5. **Visualization**: heatmaps, volcano plots, survival curves, circos plots.

---

### (G) Artificial Intelligence in Pathology

#### 1. Concept

- Uses AI (especially **deep learning**) to automatically analyze, recognize, and diagnose digital pathology slides (WSI).
- A product of combining digital pathology with AI; regarded as a major future direction of pathology.

#### 2. Basic Workflow

1. **Whole slide scanning (WSI)**: digitize pathology slides;
2. **Annotation**: pathologists label lesion regions and categories on WSI;
3. **Model training**: deep learning models (e.g., convolutional neural networks, CNN) learn from annotated data;
4. **Model validation**: test accuracy on an independent test set;
5. **Clinical application**: assist pathologists in slide review, quantitative analysis, report generation.

#### 3. Main Application Directions

1. **Tumor detection and classification**:
   - Automatic detection of tumor regions (prostate, breast, lung, colorectal);
   - Distinguish tumor vs. normal, benign vs. malignant.

2. **Prognosis and treatment-response prediction**:
   - Predict patient outcome from pathological image features (e.g., survival analysis in gastric/breast cancer);
   - Predict immunotherapy response (automated counting of tumor-infiltrating lymphocytes, TIL).

3. **Quantitative pathological indices**:
   - Automatic mitotic count (e.g., breast cancer);
   - Ki-67 proliferation index assessment;
   - TIL quantification;
   - Automated reading of hormone receptors, HER2, and other IHC results.

4. **Assistance in rare diseases and morphologically atypical cases**.

5. **Telepathology and support for primary-level hospitals**: AI helps grassroots pathologists improve diagnostic accuracy.

#### 4. Current Status and Challenges

- **Progress**:
  - In 2021, the FDA approved the first AI pathology decision-support software (prostate cancer);
  - Chinese AI pathology products are rapidly developing in lung, gastric, breast, and cervical cancer.
- **Challenges**:
  - Data quality and annotation consistency;
  - Model generalization across hospitals, stains, and devices;
  - Interpretability ("black box" problem);
  - Regulation, ethics, and liability;
  - AI is an assistive tool; **the final diagnosis is the pathologist's responsibility**.

> **Teaching outlook**: AI pathology is evolving from "assisting diagnosis" to "predicting prognosis" and "guiding treatment," and combined with multi-omics will usher in the era of "precision pathology."

#### 5. Multi-Omics Integration

- Modern precision medicine no longer satisfies with a single-layer assay; it integrates multiple layers:
  - **Genome** (DNA mutations, CNV);
  - **Transcriptome** (mRNA expression, fusion genes);
  - **Epigenome** (DNA methylation, histone modifications);
  - **Proteome** (protein expression and modifications);
  - **Radiomics** (quantitative features extracted from CT/MRI/pathology slides);
  - **Clinical information** (history, treatment response, survival).
- Bioinformatic integration constructs a patient's "molecular portrait" to achieve individualized therapy.

---

## IV. Summary

1. **CGH**: whole-genome scanning for copy-number variation (deletion/amplification); aCGH has higher resolution; used for tumor genomic aberration profiling.
2. **Biochip**: DNA microarray detects expression profiles (tumor molecular subtyping); protein microarray detects proteins/antibodies.
3. **Gene sequencing**:
   - Sanger (1st gen): accurate, low throughput;
   - NGS (2nd gen): high throughput, low cost; tumor large panels, WES/WGS, liquid biopsy;
   - 3rd gen: long reads, single-molecule.
4. **RNA-seq**: gene expression quantification, fusion genes, alternative splicing.
5. **DNA methylation**: epigenetic regulation; tumor suppressor hypermethylation and genome-wide hypomethylation; early diagnostic biomarkers.
6. **Bioinformatics**: data management, variant annotation, multi-omics integration, databases (TCGA, COSMIC).
7. **AI pathology**: based on WSI and deep learning; assists tumor detection, quantitative indices, and prognosis; the future direction of pathology but still an assistive tool — the pathologist remains responsible for the final diagnosis.

---

## V. Review Questions

1. Briefly describe the principle of CGH. How does it compare with FISH?
2. Compare the principles and applications of Sanger sequencing and NGS.
3. What is RNA-seq? How does it complement DNA microarrays?
4. What is the relationship between DNA methylation and carcinogenesis? What is the clinical significance of methylation testing?
5. Briefly describe the AI pathology workflow. What are its applications in diagnosis?
6. Why is AI pathology called an "assistive tool"? What challenges does it face?

---

## VI. References

- Main textbook: Bian Xiuwu, Li Yilei, eds. *Pathology*, 10th ed. People's Medical Publishing House, 2024. Chapter 19, Sections 10–16.
- Reference textbook: Bu Hong, Li Yilei, eds. *Pathology*, 3rd ed. (8-year/long-program). People's Medical Publishing House. Appendix 2.
- Teaching syllabus: *Detailed Teaching Syllabus for Pathology, 10th ed.*, Chapter 18.
- Reference: TCGA Research Network. Nature. 2013; etc.
- Reference: *Muir's Textbook of Pathology*, 14th ed. Molecular pathology chapter.
