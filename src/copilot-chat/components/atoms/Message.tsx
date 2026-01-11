import React, { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

import { concat, cx } from "../../../utils/style";
import { usePlugin } from "../../hooks/usePlugin";
import MermaidDiagram from "./MermaidDiagram";

const BASE_CLASSNAME = "copilot-chat-message";

export interface MessageProps {
	className?: string;
	icon: string;
	name: string;
	message: string;
	linkedNotes?: {
		path: string;
		filename: string;
		content: string;
	}[];
}

interface CodeProps {
	node?: unknown;
	className?: string;
	inline?: boolean;
	children?: React.ReactNode;
}

const ChatMessage: React.FC<MessageProps> = (props) => {
	const { className, icon, name, message, linkedNotes } = props;
	const plugin = usePlugin();
	const [isCopied, setIsCopied] = React.useState(false);

	// Collapse state (same behavior as UserMessage)
	const [isCollapsed, setIsCollapsed] = React.useState<boolean>(false);
	const [contentHeight, setContentHeight] = React.useState<number>(0);

	const collapsibleRef = React.useRef<HTMLDivElement>(null);
	const [animatedHeight, setAnimatedHeight] = React.useState<number>(0);

	const isDarkTheme = useMemo(() => {
		return document.body.classList.contains("theme-dark");
	}, [plugin?.app]);

	const isMarkdownEnabled = plugin?.settings?.enableMarkdownRendering ?? true;

	const handleCopyMessage = () => {
		navigator.clipboard
			.writeText(message)
			.then(() => {
				setIsCopied(true);
				setTimeout(() => {
					setIsCopied(false);
				}, 2000);
			})
			.catch((err) => {
				console.error("Failed to copy message: ", err);
			});
	};

	// Measure content height and handle collapse logic similar to UserMessage
	React.useLayoutEffect(() => {
		const wrapper = collapsibleRef.current;
		if (!wrapper) return;
		const content = wrapper.querySelector(
			`.${BASE_CLASSNAME}-message`,
		) as HTMLElement | null;
		if (!content) return;

		let full = content.scrollHeight;
		if (showRaw) {
			const children = Array.from(content.children) as HTMLElement[];
			full = children.reduce((sum, el) => {
				const rectH = el.offsetHeight;
				const cs = window.getComputedStyle(el);
				const mt = parseFloat(cs.marginTop || "0");
				const mb = parseFloat(cs.marginBottom || "0");
				return sum + rectH + mt + mb;
			}, 0);
		}
		setContentHeight(full);
		const collapsed = Math.min(full, 100);
		const target = isCollapsed ? collapsed : full;
		setAnimatedHeight(target);

		if (full <= 100 && isCollapsed) {
			setIsCollapsed(false);
		}
	}, [isCollapsed, message, showRaw]);

	// When collapsed, if horizontal scroll exists, scroll back to the left
	React.useEffect(() => {
		const wrapper = collapsibleRef.current;
		if (!wrapper) return;
		const content = wrapper.querySelector(
			`.${BASE_CLASSNAME}-message`,
		) as HTMLElement | null;
		if (!content) return;
		if (isCollapsed && content.scrollLeft > 0) {
			content.scrollTo({ left: 0, behavior: "smooth" });
		}
	}, [isCollapsed]);

	return (
		<div
<<<<<<< Updated upstream
			className={cx(concat(BASE_CLASSNAME, "container"), className || "")}
		>
			<div className={concat(BASE_CLASSNAME, "info")}>
				<div
					className={concat(BASE_CLASSNAME, "icon")}
					dangerouslySetInnerHTML={{ __html: icon }}
				/>
				<div className={concat(BASE_CLASSNAME, "name")}>{name}</div>
=======
			ref={collapsibleRef}
			className={cx(
				concat(BASE_CLASSNAME, "container"),
				concat(BASE_CLASSNAME, "assistant"),
				contentHeight > 100
					? concat(BASE_CLASSNAME, "collapsible")
					: "",
				isCollapsed ? concat(BASE_CLASSNAME, "collapsed") : "",
				className || "",
			)}
		>
			<ChatMessageContent
				message={message}
				isDarkTheme={isDarkTheme}
				showRaw={showRaw}
				onClick={isCollapsed ? () => setIsCollapsed(false) : undefined}
				style={
					contentHeight > 100 ? { height: animatedHeight } : undefined
				}
			/>
			{linkedNotes && linkedNotes.length > 0 && (
				<LinkedNotes notes={linkedNotes} />
			)}
			<div className={concat(BASE_CLASSNAME, "actions")}>
				{/* actions moved to bottom */}
>>>>>>> Stashed changes
				<button
					className={concat(BASE_CLASSNAME, "copy-button")}
					onClick={handleCopyMessage}
					title={isCopied ? "Copied!" : "Copy message"}
					aria-label={isCopied ? "Copied!" : "Copy message"}
				>
<<<<<<< Updated upstream
					{isCopied ? (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<polyline points="20 6 9 17 4 12"></polyline>
						</svg>
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<rect
								x="9"
								y="9"
								width="13"
								height="13"
								rx="2"
								ry="2"
							></rect>
							<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
						</svg>
=======
					<ObsidianIcon
						name={isCopied ? "lucide-check" : "lucide-copy"}
					/>
				</button>
				<button
					className={concat(BASE_CLASSNAME, "switch-button")}
					onClick={() => setShowRaw((v) => !v)}
					aria-label={
						showRaw ? "Switch to rendered" : "Switch to source"
					}
				>
					<ObsidianIcon
						name={showRaw ? "lucide-book-open" : "lucide-code-xml"}
					/>
				</button>
				<button
					className={concat(BASE_CLASSNAME, "delete-button")}
					onClick={handleDelete}
					aria-label="Delete message"
				>
					<ObsidianIcon name="lucide-trash-2" />
				</button>
				<button
					className={concat(BASE_CLASSNAME, "retry-button")}
					onClick={handleRetry}
					aria-label="Retry"
				>
					<ObsidianIcon name="lucide-rotate-cw" />
				</button>
				{contentHeight > 100 && (
					<button
						className={cx(
							concat(BASE_CLASSNAME, "toggle-button"),
							isCollapsed
								? concat(BASE_CLASSNAME, "collapsed")
								: "",
						)}
						onClick={() => setIsCollapsed((c) => !c)}
						aria-label={
							isCollapsed ? "Expand message" : "Collapse message"
						}
						style={{ marginLeft: "auto" }}
					>
						<ObsidianIcon name="lucide-chevron-down" />
					</button>
				)}
			</div>
		</div>
	);
};

// Visual wrapper: User messages
export const UserMessage: React.FC<MessageProps> = (props) => {
	const { className, message, linkedNotes, messageId, onCopy, onDelete } =
		props;
	const plugin = usePlugin();
	const [isCopied, setIsCopied] = React.useState(false);
	const [showRaw, setShowRaw] = React.useState(false);
	const [isCollapsed, setIsCollapsed] = React.useState<boolean>(true);
	const [contentHeight, setContentHeight] = React.useState<number>(0);

	const collapsibleRef = React.useRef<HTMLDivElement>(null);
	const [animatedHeight, setAnimatedHeight] = React.useState<number>(0);

	React.useLayoutEffect(() => {
		const wrapper = collapsibleRef.current;
		if (!wrapper) return;
		const content = wrapper.querySelector(
			`.${BASE_CLASSNAME}-message`,
		) as HTMLElement | null;
		if (!content) return;

		// Expanded height equals real content height; collapsed is min(full, 100px)
		let full = content.scrollHeight;
		if (showRaw) {
			// In source mode, use the sum of all child element heights (including margins)
			const children = Array.from(content.children) as HTMLElement[];
			full = children.reduce((sum, el) => {
				const rectH = el.offsetHeight;
				const cs = window.getComputedStyle(el);
				const mt = parseFloat(cs.marginTop || "0");
				const mb = parseFloat(cs.marginBottom || "0");
				return sum + rectH + mt + mb;
			}, 0);
		}
		setContentHeight(full);
		const collapsed = Math.min(full, 100);
		const target = isCollapsed ? collapsed : full;
		setAnimatedHeight(target);

		// If content height is not greater than 100px, do not collapse
		if (full <= 100 && isCollapsed) {
			setIsCollapsed(false);
		}
	}, [isCollapsed, message, showRaw]);

	// When collapsed, if horizontal scroll exists, scroll back to the left
	React.useEffect(() => {
		const wrapper = collapsibleRef.current;
		if (!wrapper) return;
		const content = wrapper.querySelector(
			`.${BASE_CLASSNAME}-message`,
		) as HTMLElement | null;
		if (!content) return;
		if (isCollapsed && content.scrollLeft > 0) {
			content.scrollTo({ left: 0, behavior: "smooth" });
		}
	}, [isCollapsed]);

	const isDarkTheme = useMemo(() => {
		return document.body.classList.contains("theme-dark");
	}, [plugin?.app]);

	const handleCopyMessage = () => {
		navigator.clipboard
			.writeText(message)
			.then(() => {
				setIsCopied(true);
				setTimeout(() => setIsCopied(false), 2000);
			})
			.catch((err) => console.error("Failed to copy message: ", err));
		onCopy?.(messageId, message);
	};

	const handleDelete = () => {
		onDelete?.(messageId);
	};

	return (
		<div
			ref={collapsibleRef}
			className={cx(
				concat(BASE_CLASSNAME, "container"),
				concat(BASE_CLASSNAME, "user"),
				contentHeight > 100
					? concat(BASE_CLASSNAME, "collapsible")
					: "",
				isCollapsed ? concat(BASE_CLASSNAME, "collapsed") : "",
				className || "",
			)}
		>
			<ChatMessageContent
				message={message}
				isDarkTheme={isDarkTheme}
				showRaw={showRaw}
				onClick={isCollapsed ? () => setIsCollapsed(false) : undefined}
				style={
					contentHeight > 100 ? { height: animatedHeight } : undefined
				}
			/>
			{contentHeight > 100 && (
				<button
					className={cx(
						concat(BASE_CLASSNAME, "toggle-button"),
						isCollapsed ? concat(BASE_CLASSNAME, "collapsed") : "",
>>>>>>> Stashed changes
					)}
				</button>
			</div>
			<div className={concat(BASE_CLASSNAME, "message")}>
				{isMarkdownEnabled ? (
					<ReactMarkdown
						remarkPlugins={[remarkGfm]}
						components={{
							p({ children }) {
								return (
									<p style={{ whiteSpace: "pre-wrap" }}>
										{children}
									</p>
								);
							},
							code({
								className,
								inline,
								children,
								...props
							}: CodeProps) {
								const match = /language-(\w+)/.exec(
									className || "",
								);
								const language = match ? match[1] : "";
								const codeContent = String(
									children || "",
								).replace(/\n$/, "");

								// Handle Mermaid diagrams
								if (
									!inline &&
									(language === "mermaid" ||
										language === "mmd")
								) {
									return (
										<MermaidDiagram
											chart={codeContent}
											isDarkTheme={isDarkTheme}
										/>
									);
								}

								// Handle other code blocks with syntax highlighting
								return !inline && match ? (
									<SyntaxHighlighter
										language={language}
										style={
											isDarkTheme
												? vscDarkPlus
												: (oneLight as Record<
														string,
														React.CSSProperties
													>)
										}
										PreTag="div"
										className={`theme-${
											isDarkTheme ? "dark" : "light"
										}`}
										customStyle={{
											background:
												"var(--code-background)",
											borderRadius: "4px",
										}}
										{...props}
									>
										{codeContent}
									</SyntaxHighlighter>
								) : (
									<code className={className} {...props}>
										{children}
									</code>
								);
							},
						}}
					>
						{message}
					</ReactMarkdown>
				) : (
					<div
						className={concat(BASE_CLASSNAME, "plain-text")}
						style={{ whiteSpace: "pre-wrap" }}
					>
						{message}
					</div>
				)}

				{linkedNotes && linkedNotes.length > 0 && (
					<div className={concat(BASE_CLASSNAME, "linked-notes")}>
						<div
							className={concat(
								BASE_CLASSNAME,
								"linked-notes-title",
							)}
						>
							Linked Notes:
						</div>
						<div
							className={concat(
								BASE_CLASSNAME,
								"linked-notes-list",
							)}
						>
							{linkedNotes.map((note, index) => (
								<div
									key={index}
									className={concat(
										BASE_CLASSNAME,
										"linked-note",
									)}
								>
									<span
										className={concat(
											BASE_CLASSNAME,
											"linked-note-filename",
										)}
									>
										[[{note.filename}]]
									</span>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ChatMessage;
