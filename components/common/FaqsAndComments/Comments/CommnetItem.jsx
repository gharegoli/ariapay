


function CommentItem({ comment }) {
    return (
        <div className="rounded-lg shadow-[0px_7px_44px_0px_#0000000A] bg-white dark:bg-[#15337B] px-3.5 sm:px-6 py-3.5 sm:py-5">
            <div className="center-between">
                <div className="center text-[#212121] dark:text-[#FFFFFF] text-sm sm:text-[18px] gap-1.5 sm:gap-2">
                    {comment.author}
                </div>
            </div>
            <div className="text-[#434343] dark:text-[#D0D0D0] text-justify leading-[25px] sm:leading-[29px] mt-[14px] sm:mt-[17px] text-sm sm:text-base">
                {comment.content}
            </div>

            {/* اگر جواب دارد */}
            {comment.children?.length > 0 && (
                <div className="mt-4 border-r-2 border-[#ddd] pr-4 space-y-4">
                    {comment.children.map((child) => (
                        <CommentItem key={child.id} comment={child} />
                    ))}
                </div>
            )}
        </div>
    );
}




export default CommentItem