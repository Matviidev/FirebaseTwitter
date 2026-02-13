import { FaGear } from "react-icons/fa6";
import { Link } from "react-router-dom";
import placeholder from "../../assets/placeholder.svg";

export const ProfileHeader = ({
  user,
  isMe,
}: {
  user: { avatarUrl: string | null; displayName: string; id: string; bio?: string | null } | undefined;
  isMe?: boolean;
}) => {
  return (
    <div className=" rounded-2xl p-6 border border-base-300 mb-8">
      <div className="flex items-center gap-6 mb-4">
        <div className="avatar">
          <div className="w-24 h-24 rounded-full ring  ring-stone-300 ring-offset-2 overflow-hidden">
            <img
              src={user?.avatarUrl || placeholder}
              alt="Profile picture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-base-content mb-2">
                {user?.displayName}
              </h1>
              <span className="text-stone-400">
                @{user?.id.slice(0, 5)}
              </span>
            </div>
            {isMe && (
              <Link to="/settings" className="btn btn-ghost btn-sm gap-2">
                <FaGear size={14} />
                Settings
              </Link>
            )}
          </div>
          {user?.bio && (
            <p className="text-base text-base-content/80 whitespace-pre-wrap leading-relaxed mt-1">
              {user.bio}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
