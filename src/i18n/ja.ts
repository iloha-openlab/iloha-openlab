import { common } from "./common";

export default {
    company: {
        nameJa: common.nameJa,
        nameEn: common.nameEn,
        tagline: common.tagline,
        mission: "専門的支援と長期的コミットメントにより、Open SourceおよびOpen Dataの持続可能なエコシステムを支える。",
        brandStory: "「いろは」とは、物事の基礎を意味します。ILOHA OpenLab は、Open SourceおよびOpen Dataの持続可能性は、確かな基盤と基礎の上に成り立つと考えます。私たちはツールの導入にとどまらず、その基盤となる技術の強化に取り組みます。",
        legalForm: "合同会社",
        headOffice: "東京都北区赤羽一丁目7-9 赤羽第一葉山ビル4F",
        fiscalYear: "1月1日から12月31日",
        contact: common.contact,
        linkedin: common.linkedin,
        id: common.id,
        corporateNumberUrl: `https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=${common.id}`,
        duns: common.duns,
        businessCategory: "ソフトウェア開発・OSS活用コンサルティング業",
        industrialClassification: "情報通信業／情報サービス業／ソフトウェア業 (G391)",
        mainBusiness: "翻訳支援・地理空間情報システムの導入支援・コンサルティング、オープンソースソフトウェア支援、自社ツール・プラグインの開発",
        representative: "三浦広志",
    },
    news: {
        title: "おしらせ",
        latestNews: "最新のおしらせ",
        backToList: "一覧に戻る",
        readMore: "詳細を見る",
    },
    nav: {
        home: "ホーム",
        news: "おしらせ",
        message: "ご挨拶",
        products: "商品・サービス",
        store: "ストア",
        support: "サポート",
        activities: "活動紹介",
        privacy: "プライバシーポリシー",
        logoPolicy: "ロゴ使用規定",
    },
    activities: {
        title: "代表の活動紹介",
        lead: "このページでは、代表社員・三浦広志の個人としてのオープンソース・オープンデータ活動を紹介します。ILOHAオープンラボは、こうした継続的なコミュニティ活動と技術的蓄積を基盤として設立されました。",
        profile: {
            title: "プロフィール概要",
            name: "三浦 広志 / Hiroshi Miura",
            position: "ILOHAオープンラボ合同会社 代表社員",
            communityPosition: "一般社団法人 OpenStreetMap Foundation Japan 代表理事",
            specialties: "OSSエコシステム支援、翻訳支援ツール、地理空間情報システム、Pythonライブラリ開発",
            links: [
                { name: "Codeberg", url: "https://codeberg.org/miurahr" },
                { name: "GitHub", url: "https://github.com/miurahr" },
                { name: "LinkedIn", url: "https://www.linkedin.com/in/miurahr/" },
                { name: "Mastodon (OSM Town)", url: "https://en.osm.town/@miurahr" },
                { name: "Liberapay", url: "https://liberapay.com/miurahr" }
            ]
        },
        communities: {
            title: "コミュニティ・教育活動",
            items: [
                {
                    name: "神戸情報大学院大学 (Kobe Institute of Computing)",
                    role: "非常勤講師 (Adjunct Professor)",
                    period: "2005年4月 – 2008年3月",
                    description: "オペレーティングシステム、オープンソースソフトウェア（Linuxカーネル等）の講義を担当"
                },
                {
                    name: "青山学院大学 地球社会共生学部 (GSC)",
                    role: "非常勤講師",
                    period: "2026年 – 現在",
                    description: "オープンソースや地理空間情報に関する教育を担当"
                },
                {
                    name: "一般社団法人 OpenStreetMap Foundation Japan (OSMFJ)",
                    role: "代表理事 (Executive Director)",
                    period: "2010年 – 現在",
                    description: "日本のOpenStreetMapコミュニティを代表する非営利法人"
                },
                {
                    name: "OmegaT プロジェクト",
                    role: "プロジェクトリード・コアコントリビューター",
                    period: "2016年 – 現在 (リード: 2023年 – 現在)",
                    description: "GNU GPL ライセンスのフリーソフトウェアCAT（コンピュータ支援翻訳）ツール"
                },
                {
                    name: "WeeklyOSM",
                    role: "編集・翻訳ボランティア（英語・日本語）",
                    description: "OpenStreetMapコミュニティの動向を伝える国際週刊ニュースメディア"
                }
            ]
        },
        projects: {
            title: "自作・主要メンテナンスOSSプロジェクト",
            items: [
                {
                    name: "aqtinstall",
                    role: "作者・メンテナー",
                    description: "マルチプラットフォーム対応の非公式 Qt CLI インストーラー。CI環境等での利用に最適化",
                    url: "https://github.com/miurahr/aqtinstall"
                },
                {
                    name: "pykakasi",
                    role: "作者・メンテナー",
                    description: "日本語（漢字・かな）をローマ字に変換するPython NLPライブラリ",
                    url: "https://github.com/miurahr/pykakasi"
                },
                {
                    name: "py7zr",
                    role: "作者・メンテナー",
                    description: "Python製7zipアーカイブ実装。LZMA2・ZStd・PPMd等の圧縮アルゴリズムに対応",
                    url: "https://github.com/miurahr/py7zr"
                },
                {
                    name: "omegat-textra-plugin",
                    role: "作者・メンテナー",
                    description: "OmegaT向けNICT TexTra機械翻訳APIプラグイン",
                    url: "https://github.com/miurahr/omegat-textra-plugin"
                },
                {
                    name: "gradle-omegat-plugin",
                    role: "作者・メンテナー",
                    description: "OmegaT翻訳メモリをGradleビルドに統合するプラグイン",
                    url: "https://codeberg.org/miurahr/gradle-omegat-plugin"
                },
                {
                    name: "unihandecode",
                    role: "作者・メンテナー",
                    description: "Unicode文字をASCIIへ変換する多言語対応ライブラリ",
                    url: "https://github.com/miurahr/unihandecode"
                },
                {
                    name: "pyppmd",
                    role: "作者・メンテナー",
                    description: "PPM（Prediction by Partial Matching）圧縮アルゴリズムのPython実装",
                    url: "https://github.com/miurahr/pyppmd"
                },
                {
                    name: "inflate64",
                    role: "作者・メンテナー",
                    description: "Enhanced Deflate（Deflate64）アルゴリズムのPython実装",
                    url: "https://github.com/miurahr/inflate64"
                }
            ]
        },
        contributions: {
            title: "コントリビューション実績",
            text: "Linux カーネル、OmegaT、GDAL、OpenStreetMap エディタ（JOSM等）、LibreOffice をはじめ、数百のオープンソースプロジェクトにコントリビューションしています。"
        },
        awards: {
            title: "主な受賞・表彰",
            items: [
                {
                    title: "情報化月間推進会議 議長賞（情報システム優良賞）（2011年）",
                    description: "震災支援プラットフォーム Sinsai.info プロジェクトの貢献"
                },
                {
                    title: "第12回（平成30年度）日本地図学会特別賞（2018年）",
                    description: "OpenStreetMapを通じた市民参加による地図作りへの貢献（OSMFJとして受賞）"
                },
                {
                    title: "Financial Use Case Working Group 貢献表彰（IOWNグローバルフォーラム、2025年）",
                    description: "MUFGとの共同白書プロジェクトにおけるワーキンググループ調整と白書執筆への貢献"
                }
            ]
        },
        publications: {
            title: "著書・翻訳",
            items: [
                {
                    title: "インフラデザインパターン－安定稼動に導く127の設計方式－",
                    publisher: "技術評論社",
                    year: "2014年",
                    role: "共著者"
                },
                {
                    title: "詳解Linuxカーネル第1版",
                    publisher: "オライリー・ジャパン",
                    year: "2001年",
                    role: "訳者（一部担当）"
                }
            ]
        },
        legacyItems: {
            title: "その他の活動・外部リンク",
            items: [
                {
                    title: "Note (miurahr)",
                    url: "https://note.com/miurahr",
                    description: "Containerd/nerdctlの日本語マニュアル翻訳や、OmegaTの初心者向けガイドなどを公開しています。",
                },
                {
                    title: "HackMD OmegaT Project",
                    url: "https://hackmd.io/@omegat",
                    description: "OmegaTのドキュメンテーションプロジェクトをリードしています。",
                },
                {
                    title: "ResearchGate (Hiroshi Miura)",
                    url: "https://www.researchgate.net/profile/Hiroshi-Miura-2",
                    description: "研究業績や公開論文などを掲載しているResearchGateのプロフィールページです。",
                },
                {
                    title: "SlideShare (miurahr)",
                    url: "https://www.slideshare.net/miurahr",
                    description: "各種カンファレンスや勉強会での発表資料を公開しています。",
                }
            ]
        }
    },
    message: {
        title: "ご挨拶",
        paragraphs: [
            "ILOHAオープンラボ合同会社のウェブサイトをご覧いただき、ありがとうございます。代表の三浦広志です。",
            "「いろは」とは、物事の基礎・いちばん最初のことを意味します。この言葉を社名に冠したのは、私たちの仕事の本質がまさにそこにあると考えているからです。",
            "オープンソースソフトウェア（OSS）やオープンデータは、今や社会の重要なインフラです。しかしその持続可能性は、目に見えやすい機能や利便性だけでなく、基盤となる技術・コミュニティ・仕組みが丁寧に育てられているかどうかにかかっています。",
            "私はこれまで、OSSコミュニティの一員として開発・翻訳・教育など様々な形で関わってきました。その経験を通じて痛感したのは、「基礎をつくる仕事」の大切さと、それを専門的かつ継続的に担う存在の必要性です。ILOHA OpenLab は、その思いから生まれた会社です。",
            "派手なことはしません。でも、長く、深く、誠実に。OSSエコシステムの土台を支える仕事を、これからも続けていきます。どうぞよろしくお願いいたします。"
        ],
        representative: "代表社員　三浦広志",
        linkedin: "LinkedIn プロフィール"
    },
    products: {
        title: "商品・サービス",
        visitStore: "オンラインストアはこちら",
        omegat: {
            pages: {
                overview: {
                    nav: "一覧",
                    metaTitle: "商品・サービス：OmegaTパッケージとDeepLプラグイン",
                    metaDescription: "すぐに使えるOmegaTパッケージと、OmegaTをお使いの方向けのプレミアムDeepLプラグインを比較できます。コンサルティングや講習のサービスもご案内します。"
                },
                package: {
                    nav: "OmegaTパッケージ",
                    metaTitle: "OmegaTパッケージ（Windows・Appleシリコン搭載Mac）",
                    metaDescription: "DeepL連携を組み込んだOmegaTを、まとめてインストール。Windows 11用の署名済みインストーラーと、Appleシリコン搭載Mac用の公証済みアプリ。15ユーロから、買い切り。"
                },
                plugin: {
                    nav: "DeepLプラグイン",
                    metaTitle: "OmegaT用プレミアムDeepLプラグイン",
                    metaDescription: "OmegaT 6.1.0以降で現在のDeepL APIを利用できるプラグイン。文体の丁寧さの指定、用語集連携、プロキシ認証に対応。Windows・macOS・Linuxで使えて10ユーロ。"
                },
                services: {
                    nav: "サービス",
                    metaTitle: "OSSコンサルティング・GIS講習サービス",
                    metaDescription: "オープンソースの翻訳ツールや地理空間システムのコンサルティング、導入支援、受託開発と、OpenStreetMap・GISの講習を提供します。"
                }
            },
            pagesNavLabel: "商品・サービス",
            hero: {
                title: "OmegaTとDeepLで、プロの翻訳環境を",
                lead: "OmegaTは、訳した文をすべて記憶して再利用できる、オープンソースの翻訳支援ツールです。DeepL連携を組み込んだパッケージですぐに始めることも、お使いのOmegaTにプラグインを追加することもできます。",
                trust: "OmegaTプロジェクトのリード、三浦広志が代表を務める会社の製品です。ILOHAオープンラボが独自に配布するもので、OmegaTプロジェクトの公式配布物ではありません。",
                paths: [
                    {
                        target: "package",
                        slug: "omegat-package",
                        question: "OmegaTが初めての方",
                        product: "OmegaTパッケージ",
                        description: "OmegaTとプラグインをまとめてインストール。Windows 11とAppleシリコン搭載Macに対応。",
                        price: "15ユーロから",
                        action: "パッケージを見る"
                    },
                    {
                        target: "plugin",
                        slug: "deepl-plugin",
                        question: "OmegaTをお使いの方",
                        product: "プレミアムDeepLプラグイン",
                        description: "文体の丁寧さの指定、用語集連携、プロキシ認証を今の環境に追加。",
                        price: "10ユーロ",
                        action: "プラグインを見る"
                    }
                ]
            },
            package: {
                title: "OmegaTパッケージ（Windows・Appleシリコン搭載Mac）",
                intro: "OmegaTは、人が行う翻訳を助ける「翻訳支援（CAT）ツール」です。訳文を決めるのはあなた。繰り返しの多い作業はOmegaTが引き受けます。このパッケージなら、OmegaTとプレミアムDeepLプラグインをまとめてインストールできます。",
                benefits: [
                    { title: "同じ文を二度訳さない", description: "訳した文は翻訳メモリに保存されます。似た文が出てくると、以前の訳を表示します。" },
                    { title: "訳語を統一できる", description: "用語集に登録した訳語が、作業中の文の横に表示されます。" },
                    { title: "DeepLの訳を下書きに", description: "文ごとにDeepLの訳文候補を表示します。そのまま使うことも、直すことも、自分で訳すこともできます。" }
                ],
                stepsTitle: "翻訳の流れ",
                steps: [
                    "Word、LibreOffice、HTMLなどのファイルをプロジェクトに追加します。",
                    "DeepLの訳、過去の訳、用語集を見ながら、一文ずつ翻訳します。",
                    "元のファイルと同じ形式で、訳文ファイルを出力します。"
                ],
                includedTitle: "パッケージの内容",
                included: [
                    "OmegaT本体（Windows 11用の署名済みインストーラー、またはAppleシリコン搭載Mac用の公証済みアプリ）",
                    "Premium DeepL Connector（組み込み済み）",
                    "特典プラグイン：Azure機械翻訳、NICT TexTra",
                    "高解像度ディスプレイに対応した最新のJavaランタイム",
                    "セットアップマニュアルと全ソースコード（ZIP）"
                ],
                freeNote: "OmegaTは、GNU General Public License version 3（GPLv3）で公開されている自由ソフトウェアです。パッケージには全ソースコードが含まれます。OmegaT自体はSourceForgeから無料で入手することもできます。パッケージの価格は、動作確認済みの一式、署名済みインストーラー、プレミアムプラグインに対するもので、当社のOmegaT開発の支えにもなります。",
                freeLinkLabel: "OmegaTプロジェクト（SourceForge）",
                detailsLabel: "インストールと更新の方法を読む",
                detailsUrl: "/ja/news/20270101-omegat-packages/",
                editionsTitle: "エディションを選ぶ",
                systemNote: "Windows 11、またはAppleシリコン（M1以降）搭載のMacが必要です。Intel搭載Macでは動作しません。",
                editions: [
                    {
                        name: "プロフェッショナル版",
                        badge: "おすすめ",
                        price: "25ユーロ",
                        version: "OmegaT 6.1.2 RC",
                        description: "日々の業務に使う方向け。6.1.2正式版へ無料でアップグレードできます。",
                        links: [
                            { label: "Windows版を購入", url: common.checkout.windowsProfessional },
                            { label: "Mac版を購入", url: common.checkout.macProfessional }
                        ]
                    },
                    {
                        name: "早期アクセス版",
                        badge: "ベータ版",
                        price: "15ユーロ",
                        version: "OmegaT 6.2.0 Beta",
                        description: "次期バージョンをいち早く試し、ご意見をくださる方向け。正式版も提供します。先着100名様限定。",
                        links: [
                            { label: "Windows版を購入", url: common.checkout.windowsEarlyAccess },
                            { label: "Mac版を購入", url: common.checkout.macEarlyAccess }
                        ]
                    }
                ],
                purchaseNote: "買い切りです。定期購読ではありません。ストアのパッケージ商品ページは英語表記です。"
            },
            plugin: {
                title: "OmegaT用プレミアムDeepLプラグイン",
                intro: "お使いのOmegaT、プロジェクト、設定はそのまま。Premium DeepL Connectorは、DeepL API v2の訳文候補を機械翻訳ペインに表示し、実務に必要な設定を加えます。OmegaT 6.0.1までに同梱されていたDeepLプラグインは、現在のDeepL APIでは動作しません。",
                features: [
                    { title: "文体の丁寧さを指定", description: "対応言語では、丁寧な文体やくだけた文体をDeepLに指定できます。" },
                    { title: "用語集連携", description: "OmegaTの用語集をDeepLの翻訳に利用できます。OmegaTに読み込まれたローカル用語集からDeepLの用語集を作成し、それを使って翻訳をリクエストします。翻訳中の文に含まれる用語だけでなく、読み込まれたすべての原語と訳語がDeepLに送信されます。機密性の高い用語を使う前に、「よくある質問」をご確認ください。" },
                    { title: "プロキシ認証", description: "OmegaTに設定したプロキシログインを使い、社内ネットワークからも利用できます。" },
                    { title: "API使用量を調整", description: "訳文候補は自動で取得するか、Ctrl+Shift+Mを押したときだけ取得するかを選べます。" }
                ],
                screenshotAlt: "OmegaTのDeepL Translate設定画面。APIキー、ローカル用語集の使用、フォーマリティの設定項目",
                screenshotCaption: "OmegaTの用語集・フォーマリティ設定画面",
                requirementsTitle: "動作環境",
                requirements: [
                    "OmegaT 6.1.0以降（ヘルプ → バージョン情報で確認できます）",
                    "Windows、macOS、Linux",
                    "DeepL APIキー（無料・有料プランのどちらでも可）"
                ],
                installTitle: "インストール方法",
                install: [
                    "注文ページからプラグインのJARファイルをダウンロードします。",
                    "OmegaTで「オプション → 環境設定 → プラグイン」を開き、「ディスクからプラグインをインストール」を選びます。",
                    "OmegaTを再起動し、「機械翻訳」でDeepL Translateを有効にしてAPIキーを入力します。"
                ],
                offer: {
                    name: "プラグイン単体版（早期アクセス版）",
                    price: "10ユーロ",
                    description: "ベータ版と正式版、セットアップマニュアル、特典のAzure・TexTraプラグイン。買い切り、先着100名様限定。",
                    label: "プラグインを購入",
                    url: common.checkout.pluginJa
                },
                detailsLabel: "機能と設定の詳しい説明を読む",
                detailsUrl: "/ja/news/20260510-omegat-deepl-premium/"
            },
            apiNotice: {
                title: "DeepL APIキーは別途必要です",
                text: "パッケージにもプラグインにも、DeepL APIキーは含まれていません。DeepL APIの無料または有料プランに登録し、取得したキーをOmegaTに入力してください。有料プランの料金はDeepLから別途請求されます。",
                linkLabel: "DeepL APIキーを取得"
            },
            faqTitle: "よくある質問",
            faq: [
                { pages: ["overview", "package", "plugin"], q: "パッケージとプラグイン、どちらを選べばよいですか？", a: "OmegaTをまだお持ちでない方、必要なものが揃った署名済みの環境を新しく導入したい方にはパッケージをおすすめします。OmegaT 6.1.0以降をすでにお使いの方、Linuxをお使いの方はプラグインをお選びください。" },
                { pages: ["package"], q: "文書全体を自動で翻訳できますか？", a: "OmegaTは翻訳する人のためのツールで、ワンクリックで文書を変換するものではありません。DeepLが文ごとに下書きを示し、最終的な訳文はご自身で決めます。" },
                { pages: ["plugin"], q: "OmegaTにはDeepLプラグインが同梱されていませんか？", a: "OmegaT 6.0.1までは同梱されていましたが、そのプラグインは現在のDeepL APIでは動作しません。Premium DeepL Connectorは現在のAPIに対応し、文体の丁寧さの指定、用語集連携、プロキシ認証も利用できます。動作にはOmegaT 6.1.0以降が必要です。6.0.1以前をお使いの方は、OmegaTを更新するか、パッケージをお選びください。" },
                { pages: ["package", "plugin"], q: "DeepL翻訳の有料プランを契約していれば使えますか？", a: "本プラグインにはDeepL APIのキーが必要です。APIは別のプランとして提供されているため、APIを利用できるかどうかをDeepLのアカウントでご確認ください。" },
                { pages: ["package", "plugin"], q: "翻訳する文章はDeepLに送信されますか？", a: "はい。訳文候補を取得する文はDeepLに送信されます。用語集連携を有効にすると、OmegaTに読み込まれた用語集のすべての原語と訳語も送信され、それをもとにDeepLの用語集が作成されます。文章や用語に機密情報が含まれる場合は、事前にDeepLの利用規約をご確認ください。外部に送信できない用語がある場合は、用語集連携を無効のままお使いください。" },
                { pages: ["package", "plugin"], q: "AzureやTexTraのアカウントも必要ですか？", a: "特典プラグインを使う場合にのみ必要です。サービスごとにアカウントをご用意ください。" }
            ],
            supportFaq: {
                text: "OmegaTの使い方でお困りの方へ。導入、ファイル形式、用語集、機械翻訳、トラブル対処など、よくある質問への回答をサポートサイトにまとめています（英語）。",
                linkLabel: "OmegaTのFAQを見る"
            },
            support: {
                text: "ご購入前のご質問もお気軽にどうぞ。",
                siteLabel: "サポートサイトで質問する",
                mailLabel: "メールで問い合わせる"
            },
            servicesTitle: "サービス",
            servicesPageTitle: "コンサルティング・講習サービス",
            servicesLead: "翻訳と地理空間情報の分野で、オープンソースソフトウェアの導入と拡張を支援し、使いこなすための講習も行います。",
            servicesAction: "サービスを見る",
            servicesContact: "ご要望をお聞かせください。内容に合わせてご提案します。",
        },
        categories: [
            {
                id: "omegat",
                name: "OmegaT関連プロダクト",
                description: "Windows 11とAppleシリコン搭載Mac用のすぐに使えるOmegaTパッケージと、OmegaTをお使いの方向けのプレミアムDeepLプラグインを提供します。",
                items: []
            },
            {
                id: "oss",
                name: "OSSコンサルティングサービス",
                description: "オープンソース翻訳ツールや地理空間システムに関する技術コンサルティング、導入支援、受託開発を提供します。",
                items: []
            },
            {
                id: "osm",
                name: "OSM教育・GIS導入支援",
                description: "OpenStreetMapを用いたマッピング技術トレーニング、GIS教育サービスを提供します。青山学院大学でのGIS・オープンデータ教育の経験に基づき、OSSを活用した実践的な地理空間情報ハンドリングの講習を提供します。",
                activitiesLink: "代表の活動紹介はこちら",
                items: [
                    {
                        name: "地理空間情報・OSS活用講習・コンサルティング",
                        description: "GIS（地理情報システム）やオープンデータの利活用、OSSツールの導入に関する教育・支援サービスです。お客様のニーズに合わせたカリキュラムを提案いたします。",
                        variations: [
                            {
                                name: "単発講義・セミナー",
                                description: "特定のテーマ（OSMマッピング、QGIS基礎、オープンデータ活用等）に絞った1回からの講義・実習。"
                            },
                            {
                                name: "教材・テキスト作成",
                                description: "組織内の教育や研修に利用するための、OSS・GIS・オープンデータに関する専門的なテキスト・マニュアルの執筆。"
                            },
                            {
                                name: "フルコース講習",
                                description: "基礎から応用まで体系的に学ぶ、複数回にわたる継続的な教育プログラムの提供。"
                            }
                        ],
                        pricing: [
                            { name: "価格", price: "お見積り", description: "ご要望の内容、期間、規模に応じて個別にご提案いたします。" }
                        ]
                    }
                ]
            }
        ]
    },

    business: [
        "翻訳支援ソフトウェア及び関連システムの導入支援、保守、運用支援並びにコンサルティング",
        "翻訳支援ツール、業務支援ツール及び関連ソフトウェアのプラグイン、拡張機能の開発及び販売",
        "オープンソースソフトウェアに関する導入支援、技術支援、調査研究及びコンサルティング",
        "地理空間情報の収集、加工、解析及び提供サービス並びにオープンデータを活用したシステムの構築",
        "コンピュータソフトウェア及び情報システムの設計、開発、保守、運用支援",
        "情報処理、翻訳技術及びオープンデータ活用に関する教育、研修並びにセミナーの開催",
        "情報処理及び情報提供サービス",
        "前各号に附帯又は関連する一切の事業"
    ]
}